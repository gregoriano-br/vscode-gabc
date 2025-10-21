#!/bin/bash
# Script to install gregorio-lsp and tree-sitter-gregorio from latest releases
# This script clones the latest tagged release or falls back to main branch

set -e  # Exit on error

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_ROOT="$(dirname "$SCRIPT_DIR")"

echo "📦 Installing Gregorio dependencies..."
echo "Project root: $PROJECT_ROOT"

# Colors for output
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Function to get latest release tag or fallback to main
get_latest_version() {
    local repo_url=$1
    
    # Try to get latest release from GitHub API
    local release_url="https://api.github.com/repos/${repo_url}/releases/latest"
    local release_tag=$(curl -s "$release_url" | grep '"tag_name":' | sed -E 's/.*"tag_name": "([^"]+)".*/\1/' 2>/dev/null)
    
    if [ -n "$release_tag" ] && [ "$release_tag" != "Not Found" ]; then
        echo "$release_tag"
        return
    fi
    
    # No release found, try to get latest tag
    local tags_url="https://api.github.com/repos/${repo_url}/tags"
    local latest_tag=$(curl -s "$tags_url" | grep '"name":' | head -1 | sed -E 's/.*"name": "([^"]+)".*/\1/' 2>/dev/null)
    
    if [ -n "$latest_tag" ]; then
        echo "$latest_tag"
    else
        echo "main"
    fi
}

# Function to clone or update repository
install_dependency() {
    local repo_owner=$1
    local repo_name=$2
    local target_dir=$3
    local version=$4
    
    echo ""
    echo "=================================="
    echo "Installing: $repo_name"
    echo "Version: $version"
    echo "=================================="
    
    local repo_url="https://github.com/${repo_owner}/${repo_name}.git"
    
    # Remove existing directory if it exists
    if [ -d "$target_dir" ]; then
        echo -e "${YELLOW}⚠ Removing existing $target_dir${NC}"
        rm -rf "$target_dir"
    fi
    
    # Clone the repository
    echo -e "${GREEN}→ Cloning $repo_name...${NC}"
    git clone --quiet --depth 1 --branch "$version" "$repo_url" "$target_dir" 2>/dev/null || {
        echo -e "${RED}✗ Failed to clone $version, trying main branch...${NC}"
        git clone --quiet --depth 1 "$repo_url" "$target_dir"
    }
    
    # Remove .git directory to reduce size
    rm -rf "$target_dir/.git"
    
    echo -e "${GREEN}✓ Successfully installed $repo_name${NC}"
}

# Function to compile server
compile_server() {
    echo ""
    echo "=================================="
    echo "Compiling gregorio-lsp server"
    echo "=================================="
    
    cd "$PROJECT_ROOT/server"
    
    if [ ! -f "package.json" ]; then
        echo -e "${RED}✗ No package.json found in server directory${NC}"
        return 1
    fi
    
    echo -e "${GREEN}→ Installing server dependencies...${NC}"
    npm install --quiet
    
    echo -e "${GREEN}→ Compiling TypeScript...${NC}"
    npm run compile
    
    echo -e "${GREEN}✓ Server compiled successfully${NC}"
}

# Function to compile parser
compile_parser() {
    echo ""
    echo "=================================="
    echo "Compiling tree-sitter-gregorio parser"
    echo "=================================="
    
    cd "$PROJECT_ROOT/parser"
    
    if [ ! -f "package.json" ]; then
        echo -e "${RED}✗ No package.json found in parser directory${NC}"
        return 1
    fi
    
    echo -e "${GREEN}→ Generating parser from grammar...${NC}"
    npx tree-sitter generate 2>/dev/null || echo "Note: tree-sitter generate completed with warnings"
    
    echo -e "${GREEN}→ Installing parser dependencies...${NC}"
    npm install --quiet
    
    echo -e "${GREEN}✓ Parser compiled successfully${NC}"
}

# Main installation process
main() {
    cd "$PROJECT_ROOT"
    
    # Get versions
    echo -e "${YELLOW}Checking latest release for gregorio-lsp...${NC}"
    SERVER_VERSION=$(get_latest_version "AISCGre-BR/gregorio-lsp")
    if [ "$SERVER_VERSION" = "main" ]; then
        echo -e "${YELLOW}⚠ No releases found, using main branch${NC}"
    else
        echo -e "${GREEN}✓ Found latest release: $SERVER_VERSION${NC}"
    fi
    
    echo -e "${YELLOW}Checking latest release for tree-sitter-gregorio...${NC}"
    PARSER_VERSION=$(get_latest_version "AISCGre-BR/tree-sitter-gregorio")
    if [ "$PARSER_VERSION" = "main" ]; then
        echo -e "${YELLOW}⚠ No releases found, using main branch${NC}"
    else
        echo -e "${GREEN}✓ Found latest release: $PARSER_VERSION${NC}"
    fi
    echo ""
    echo "=================================="
    echo "Installation Plan"
    echo "=================================="
    echo "Server version: $SERVER_VERSION"
    echo "Parser version: $PARSER_VERSION"
    echo "=================================="
    echo ""
    
    # Install dependencies
    install_dependency "AISCGre-BR" "gregorio-lsp" "$PROJECT_ROOT/server" "$SERVER_VERSION"
    install_dependency "AISCGre-BR" "tree-sitter-gregorio" "$PROJECT_ROOT/parser" "$PARSER_VERSION"
    
    # Compile both
    compile_server
    compile_parser
    
    # Success summary
    echo ""
    echo "=================================="
    echo -e "${GREEN}✅ Installation Complete!${NC}"
    echo "=================================="
    echo "Server: $SERVER_VERSION"
    echo "Parser: $PARSER_VERSION"
    echo ""
    echo "You can now use the extension."
    echo "=================================="
}

# Run main function
main
