#!/usr/bin/env node
/**
 * Installation script for gregorio-lsp and tree-sitter-gregorio
 * Downloads and compiles the latest tagged releases
 */

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const https = require('https');

const PROJECT_ROOT = path.join(__dirname, '..');
const SERVER_DIR = path.join(PROJECT_ROOT, 'server');
const PARSER_DIR = path.join(PROJECT_ROOT, 'parser');

// ANSI color codes
const colors = {
    reset: '\x1b[0m',
    green: '\x1b[32m',
    yellow: '\x1b[33m',
    red: '\x1b[31m',
    blue: '\x1b[34m'
};

function log(message, color = 'reset') {
    console.log(`${colors[color]}${message}${colors.reset}`);
}

/**
 * Get latest tag from GitHub API
 * Used when no formal releases exist
 */
function getLatestTag(owner, repo) {
    return new Promise((resolve) => {
        const url = `https://api.github.com/repos/${owner}/${repo}/tags`;
        
        https.get(url, {
            headers: { 'User-Agent': 'vscode-gregorio-installer' }
        }, (res) => {
            let data = '';
            
            res.on('data', chunk => data += chunk);
            res.on('end', () => {
                try {
                    const tags = JSON.parse(data);
                    if (Array.isArray(tags) && tags.length > 0 && tags[0].name) {
                        resolve(tags[0].name);
                    } else {
                        resolve(null);
                    }
                } catch (e) {
                    resolve(null);
                }
            });
        }).on('error', () => {
            resolve(null);
        });
    });
}

/**
 * Get latest release version from GitHub API
 * Falls back to latest tag if no releases found
 * Falls back to 'main' if no tags found
 */
function getLatestRelease(owner, repo) {
    return new Promise(async (resolve) => {
        const releaseUrl = `https://api.github.com/repos/${owner}/${repo}/releases/latest`;
        
        log(`Checking latest release for ${repo}...`, 'yellow');
        
        https.get(releaseUrl, {
            headers: { 'User-Agent': 'vscode-gregorio-installer' }
        }, (res) => {
            let data = '';
            
            res.on('data', chunk => data += chunk);
            res.on('end', async () => {
                try {
                    const json = JSON.parse(data);
                    if (json.tag_name) {
                        log(`✓ Found latest release: ${json.tag_name}`, 'green');
                        resolve(json.tag_name);
                        return;
                    }
                } catch (e) {
                    // Not a release, try tags
                }
                
                // No release found, try latest tag
                log('⚠ No releases found, checking for tags...', 'yellow');
                const tag = await getLatestTag(owner, repo);
                
                if (tag) {
                    log(`✓ Found latest tag: ${tag}`, 'green');
                    resolve(tag);
                } else {
                    log('⚠ No tags found, using main branch', 'yellow');
                    resolve('main');
                }
            });
        }).on('error', async (err) => {
            log(`⚠ Error fetching release info: ${err.message}`, 'yellow');
            
            // Try tags as fallback
            const tag = await getLatestTag(owner, repo);
            if (tag) {
                log(`✓ Found latest tag: ${tag}`, 'green');
                resolve(tag);
            } else {
                log('⚠ Falling back to main branch', 'yellow');
                resolve('main');
            }
        });
    });
}

/**
 * Execute command and stream output
 */
function exec(command, options = {}) {
    try {
        execSync(command, {
            cwd: options.cwd || PROJECT_ROOT,
            stdio: options.silent ? 'pipe' : 'inherit',
            encoding: 'utf-8'
        });
        return true;
    } catch (error) {
        if (!options.ignoreError) {
            log(`✗ Command failed: ${command}`, 'red');
            throw error;
        }
        return false;
    }
}

/**
 * Remove directory recursively
 */
function removeDir(dir) {
    if (fs.existsSync(dir)) {
        log(`⚠ Removing existing ${path.basename(dir)}`, 'yellow');
        fs.rmSync(dir, { recursive: true, force: true });
    }
}

/**
 * Clone repository at specific version
 */
function cloneRepo(owner, repo, targetDir, version) {
    log(`\n${'='.repeat(50)}`, 'blue');
    log(`Installing: ${repo}`, 'blue');
    log(`Version: ${version}`, 'blue');
    log('='.repeat(50), 'blue');
    
    const repoUrl = `https://github.com/${owner}/${repo}.git`;
    
    removeDir(targetDir);
    
    log(`→ Cloning ${repo}...`, 'green');
    
    // Try to clone specific version
    const cloneSuccess = exec(
        `git clone --quiet --depth 1 --branch ${version} ${repoUrl} ${targetDir}`,
        { silent: true, ignoreError: true }
    );
    
    if (!cloneSuccess) {
        log(`✗ Failed to clone ${version}, trying main branch...`, 'red');
        exec(`git clone --quiet --depth 1 ${repoUrl} ${targetDir}`);
    }
    
    // Remove .git directory to reduce size
    const gitDir = path.join(targetDir, '.git');
    if (fs.existsSync(gitDir)) {
        fs.rmSync(gitDir, { recursive: true, force: true });
    }
    
    log(`✓ Successfully cloned ${repo}`, 'green');
}

/**
 * Compile LSP server
 */
function compileServer() {
    log(`\n${'='.repeat(50)}`, 'blue');
    log('Compiling gregorio-lsp server', 'blue');
    log('='.repeat(50), 'blue');
    
    if (!fs.existsSync(path.join(SERVER_DIR, 'package.json'))) {
        log('✗ No package.json found in server directory', 'red');
        throw new Error('Server package.json not found');
    }
    
    log('→ Installing server dependencies...', 'green');
    exec('npm install', { cwd: SERVER_DIR, silent: true });
    
    log('→ Compiling TypeScript...', 'green');
    exec('npm run compile', { cwd: SERVER_DIR });
    
    log('✓ Server compiled successfully', 'green');
}

/**
 * Compile tree-sitter parser
 */
function compileParser() {
    log(`\n${'='.repeat(50)}`, 'blue');
    log('Compiling tree-sitter-gregorio parser', 'blue');
    log('='.repeat(50), 'blue');
    
    if (!fs.existsSync(path.join(PARSER_DIR, 'package.json'))) {
        log('✗ No package.json found in parser directory', 'red');
        throw new Error('Parser package.json not found');
    }
    
    log('→ Generating parser from grammar...', 'green');
    exec('npx tree-sitter generate', { cwd: PARSER_DIR, ignoreError: true });
    
    log('→ Installing parser dependencies...', 'green');
    exec('npm install', { cwd: PARSER_DIR, silent: true });
    
    log('✓ Parser compiled successfully', 'green');
}

/**
 * Main installation process
 */
async function main() {
    try {
        log('\n📦 Installing Gregorio dependencies...', 'blue');
        log(`Project root: ${PROJECT_ROOT}\n`);
        
        // Get latest versions
        const serverVersion = await getLatestRelease('AISCGre-BR', 'gregorio-lsp');
        const parserVersion = await getLatestRelease('AISCGre-BR', 'tree-sitter-gregorio');
        
        log(`\n${'='.repeat(50)}`, 'blue');
        log('Installation Plan', 'blue');
        log('='.repeat(50), 'blue');
        log(`Server version: ${serverVersion}`);
        log(`Parser version: ${parserVersion}`);
        log('='.repeat(50) + '\n', 'blue');
        
        // Clone repositories
        cloneRepo('AISCGre-BR', 'gregorio-lsp', SERVER_DIR, serverVersion);
        cloneRepo('AISCGre-BR', 'tree-sitter-gregorio', PARSER_DIR, parserVersion);
        
        // Compile both
        compileServer();
        compileParser();
        
        // Success summary
        log(`\n${'='.repeat(50)}`, 'blue');
        log('✅ Installation Complete!', 'green');
        log('='.repeat(50), 'blue');
        log(`Server: ${serverVersion}`);
        log(`Parser: ${parserVersion}`);
        log('\nYou can now use the extension.');
        log('='.repeat(50) + '\n', 'blue');
        
    } catch (error) {
        log(`\n❌ Installation failed: ${error.message}`, 'red');
        process.exit(1);
    }
}

// Run installation
main();
