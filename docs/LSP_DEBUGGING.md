# Debugging the Gregorio Language Server

This guide explains how to debug the Gregorio LSP (Language Server Protocol) integration in VS Code.

## Prerequisites

- VS Code with the extension loaded in development mode
- Gregorio LSP server compiled (in `server/out/server.js`)
- Tree-sitter parser compiled (in `parser/build/`)

## Quick Start

### Method 1: View LSP Output Channel

This is the easiest way to see if the LSP is working:

1. Open VS Code with your GABC file
2. Press **Ctrl+Shift+P** (or Cmd+Shift+P on Mac)
3. Type "Output" and select **View: Toggle Output**
4. In the Output panel dropdown, select:
   - **"Gregorio Language Server"** - For server messages
   - **"Gregorio Language Server Trace"** - For detailed communication logs

### Method 2: Enable Verbose Logging

Add to your VS Code settings (`.vscode/settings.json` or workspace settings):

```json
{
	"gregorioLsp.enabled": true,
	"gregorioLsp.trace.server": "verbose"
}
```

Or use the provided workspace file: `vscode-gregorio.code-workspace`

### Method 3: Debug with Breakpoints

1. Open the `vscode-gregorio` project in VS Code
2. Press **F5** or select **"Run Extension"** from the Debug menu
3. This opens a new VS Code window with the extension loaded
4. In the **original** VS Code window:
   - Go to Debug view (**Ctrl+Shift+D**)
   - Select **"Attach to LSP Server"**
   - Click the green play button
5. Set breakpoints in `server/out/**/*.js` files
6. In the **Extension Development Host** window, open a `.gabc` file
7. Breakpoints will be hit when the server processes the file

## Verifying LSP is Active

### Check Status Bar

Look for **"$(check) Gregorio LSP"** in the status bar (bottom right).

States:
- `$(check) Gregorio LSP` - Server is running (green)
- `$(sync~spin) Gregorio LSP` - Server is starting (spinning)
- `$(warning) Gregorio LSP` - Server stopped or error (yellow/red)

### Check Console Output

In the Extension Development Host window:
- Press **Ctrl+Shift+I** to open Developer Tools
- Go to **Console** tab
- Look for messages like:
  ```
  Activating Gregorio GABC extension...
  Using Gregorio LSP server at: /path/to/server/out/server.js
  ✅ Gregorio LSP integration activated
  Gregorio LSP client activated
  ```

### Test LSP Functionality

Open a `.gabc` file and check for:

1. **Diagnostics** (squiggly lines for errors)
2. **Hover Information** (hover over GABC elements)
3. **Auto-completion** (press Ctrl+Space)
4. **NABC-lines Validation** (add/remove `nabc-lines:` header)

## Common Issues

### Issue: "LSP server not found"

**Cause**: Server not compiled or missing

**Solution**:
```bash
cd vscode-gregorio
npm run compile:server
# Or
npm install
```

Verify:
```bash
test -f server/out/server.js && echo "✓ Server exists" || echo "✗ Server missing"
```

### Issue: No diagnostics appearing

**Possible causes**:

1. **LSP disabled**
   - Check: `gregorioLsp.enabled` setting
   - Solution: Set to `true`

2. **Validation disabled**
   - Check: `gregorioLsp.enableSemanticValidation` and `gregorioLsp.enableNabcLinesValidation`
   - Solution: Set both to `true`

3. **File not recognized as GABC**
   - Check: File has `.gabc` extension
   - Check: Language mode in status bar shows "GABC"

4. **Server not starting**
   - Check Output panel: "Gregorio Language Server"
   - Look for error messages

### Issue: Server starts but no validation for nabc-lines

**Check these settings**:
```json
{
	"gregorioLsp.enableNabcLinesValidation": true,
	"gregorioLsp.strictAlternationChecking": true
}
```

**Test file** (should show error without `nabc-lines:` header):
```gabc
name: Test;
%%
(c4) Test(c) with(d) NABC(e) notation(f).
```

Expected: No errors (it's valid GABC)

**Test file with NABC** (should require `nabc-lines:` header):
```gabc
name: Test NABC;
%%
(c4) Test(pr1a) with(cl) NABC(vi) notation(pu).
```

Expected: Error if `nabc-lines:` header is missing

### Issue: Cannot attach debugger

**Cause**: LSP server not started or not in debug mode

**Solution**:
1. Make sure you started with **"Run Extension"** (F5)
2. The server runs with `--inspect=6009` by default
3. Wait for the extension to fully load before attaching
4. Try restarting the LSP server: 
   - Press Ctrl+Shift+P
   - Type "Gregorio: Restart LSP Server"

## Testing NABC-lines Validation

### Test Case 1: Missing nabc-lines header

```gabc
name: Test NABC without header;
%%
(c4) Test(pr1a) file(vi).
```

**Expected**:
- 🔴 Error: "NABC-lines alternation pattern required but nabc-lines header not found"
- **Fix**: Add `nabc-lines: 1;` before `%%`

### Test Case 2: Invalid alternation pattern

```gabc
name: Test Invalid Pattern;
nabc-lines: 3;
%%
(c4) Line(a) one(b) here(c).
(c4) Line(d) two(e) here(f).
```

**Expected**:
- 🔴 Error on line 2: "Expected 3 syllables based on nabc-lines alternation but found 3"
- (The pattern should alternate, but this doesn't follow the rule)

### Test Case 3: Valid alternation

```gabc
name: Test Valid Pattern;
nabc-lines: 0;
%%
(c4) All(a) GABC(b) notation(c).
(c4) No(d) NABC(e) here(f).
```

**Expected**:
- ✅ No errors (nabc-lines: 0 means all lines are GABC)

## Advanced: Server-Side Logging

To add logging to the server, edit `server/src/server.ts` and add:

```typescript
connection.console.log('Debug message from server');
connection.console.warn('Warning from server');
connection.console.error('Error from server');
```

Then recompile:
```bash
cd server
npm run compile
```

These will appear in the "Gregorio Language Server" output channel.

## Debug Workflow

Typical debugging session:

1. **Start Extension** (F5)
   - New VS Code window opens
   - Check console for "LSP integration activated"

2. **Check Output Panel**
   - View → Output → "Gregorio Language Server"
   - Should show initialization messages

3. **Open Test File**
   - Open or create a `.gabc` file
   - Check status bar for "$(check) Gregorio LSP"

4. **Modify File**
   - Add/remove `nabc-lines:` header
   - Add NABC notation (e.g., `(pr1a)`)
   - Wait 1-2 seconds for validation

5. **Observe Results**
   - Red squiggles under errors
   - Hover for error messages
   - Check Problems panel (**Ctrl+Shift+M**)

6. **If Issues**: Enable verbose logging
   ```json
   "gregorioLsp.trace.server": "verbose"
   ```
   Check "Gregorio Language Server Trace" output

## Configuration Reference

All LSP settings (in `settings.json` or workspace settings):

```json
{
	// Core LSP settings
	"gregorioLsp.enabled": true,
	"gregorioLsp.serverPath": "bundled",
	"gregorioLsp.trace.server": "verbose",  // "off" | "messages" | "verbose"
	
	// Validation settings
	"gregorioLsp.maxNumberOfProblems": 1000,
	"gregorioLsp.enableSemanticValidation": true,
	"gregorioLsp.enableNabcLinesValidation": true,
	"gregorioLsp.strictAlternationChecking": true,
	"gregorioLsp.enableQuilismaValidation": true
}
```

## Troubleshooting Checklist

Before reporting an issue, verify:

- [ ] Server compiled: `server/out/server.js` exists
- [ ] Parser compiled: `parser/build/Release/tree_sitter_gregorio_binding.node` exists
- [ ] Extension activated: Console shows activation messages
- [ ] LSP enabled: `gregorioLsp.enabled` is `true`
- [ ] Status bar shows: "$(check) Gregorio LSP"
- [ ] File has `.gabc` extension
- [ ] Language mode is "GABC"
- [ ] Validation enabled: `gregorioLsp.enableNabcLinesValidation` is `true`
- [ ] Output panel shows no errors
- [ ] Tried restarting LSP server (Command Palette → "Gregorio: Restart LSP Server")

## Getting Help

If the LSP still doesn't work:

1. **Collect Information**:
   - VS Code version
   - Extension version
   - Output from "Gregorio Language Server" panel
   - Output from "Gregorio Language Server Trace" panel (with `"trace.server": "verbose"`)
   - Console output (Ctrl+Shift+I)
   - Test `.gabc` file content

2. **Check Documentation**:
   - `docs/DEPENDENCY_MANAGEMENT.md` - Installation issues
   - `docs/TAGGING_STRATEGY.md` - Version issues
   - Server source: `/home/laercio/Documentos/gregorio-lsp/`

3. **Open an Issue**:
   - https://github.com/AISCGre-BR/vscode-gregorio/issues
   - Include all information from step 1

## Quick Test Script

Run this to verify everything is set up:

```bash
#!/bin/bash
cd /path/to/vscode-gregorio

echo "=== Gregorio LSP Debug Check ==="
echo

echo "1. Server exists?"
test -f server/out/server.js && echo "   ✓ YES" || echo "   ✗ NO - Run: npm run compile:server"

echo "2. Parser exists?"
test -f parser/build/Release/tree_sitter_gregorio_binding.node && echo "   ✓ YES" || echo "   ✗ NO - Run: npm run compile:parser"

echo "3. Server can start?"
node server/out/server.js --help >/dev/null 2>&1 && echo "   ✓ YES" || echo "   ✗ NO - Check Node.js version"

echo "4. Extension entry point?"
test -f main.js && echo "   ✓ YES" || echo "   ✗ NO - Missing main.js"

echo "5. LSP client?"
test -f lsp-client.js && echo "   ✓ YES" || echo "   ✗ NO - Missing lsp-client.js"

echo
echo "If all checks pass, LSP should work in debug mode."
echo "Press F5 in VS Code to test."
```

## Summary

**To debug the LSP**:
1. Press F5 to run the extension
2. Open the Output panel → "Gregorio Language Server"
3. Open a `.gabc` file
4. Look for the LSP status in the status bar
5. Test with NABC notation to trigger validation

**Key debug command**: Ctrl+Shift+P → "Gregorio: Restart LSP Server"

**Key setting**: `"gregorioLsp.trace.server": "verbose"`
