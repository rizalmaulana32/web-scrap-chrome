#!/bin/bash

# Web Scraper Assistant - Installation Verification Script
# This script checks that all required files exist and are properly configured

echo "🔍 Web Scraper Assistant - Installation Verification"
echo "=================================================="
echo ""

# Color codes
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Track errors
ERRORS=0

# Check if we're in the right directory
if [ ! -f "manifest.json" ]; then
    echo -e "${RED}❌ Error: manifest.json not found. Please run this script from the web-scrap-chrome directory.${NC}"
    exit 1
fi

echo "📁 Checking project files..."
echo ""

# Required files
declare -a required_files=(
    "manifest.json"
    "background.js"
    "content.js"
    "popup.html"
    "popup.js"
    "icons/icon16.png"
    "icons/icon48.png"
    "icons/icon128.png"
)

# Check each required file
for file in "${required_files[@]}"; do
    if [ -f "$file" ]; then
        echo -e "${GREEN}✓${NC} $file"
    else
        echo -e "${RED}✗${NC} $file ${RED}(MISSING)${NC}"
        ((ERRORS++))
    fi
done

echo ""
echo "📄 Checking documentation files..."
echo ""

# Documentation files
declare -a doc_files=(
    "README.md"
    "INSTALLATION.md"
    "PROJECT_SUMMARY.md"
)

for file in "${doc_files[@]}"; do
    if [ -f "$file" ]; then
        echo -e "${GREEN}✓${NC} $file"
    else
        echo -e "${YELLOW}⚠${NC} $file ${YELLOW}(optional, not found)${NC}"
    fi
done

echo ""
echo "🔧 Checking manifest.json structure..."
echo ""

# Check manifest.json for required fields
if command -v jq &> /dev/null; then
    # Use jq if available
    manifest_version=$(jq -r '.manifest_version' manifest.json 2>/dev/null)
    name=$(jq -r '.name' manifest.json 2>/dev/null)
    version=$(jq -r '.version' manifest.json 2>/dev/null)

    if [ "$manifest_version" = "3" ]; then
        echo -e "${GREEN}✓${NC} Manifest version: 3 (V3)"
    else
        echo -e "${RED}✗${NC} Manifest version: $manifest_version ${RED}(should be 3)${NC}"
        ((ERRORS++))
    fi

    echo -e "${GREEN}✓${NC} Extension name: $name"
    echo -e "${GREEN}✓${NC} Version: $version"
else
    # Fallback if jq not available
    if grep -q '"manifest_version": 3' manifest.json; then
        echo -e "${GREEN}✓${NC} Manifest version: 3 (V3)"
    else
        echo -e "${RED}✗${NC} Manifest V3 not detected${NC}"
        ((ERRORS++))
    fi
fi

echo ""
echo "📊 File size check..."
echo ""

# Check file sizes
for file in background.js content.js popup.js popup.html; do
    if [ -f "$file" ]; then
        size=$(wc -c < "$file")
        if [ $size -gt 100 ]; then
            echo -e "${GREEN}✓${NC} $file ($(numfmt --to=iec-i --suffix=B $size))"
        else
            echo -e "${YELLOW}⚠${NC} $file is very small ($(numfmt --to=iec-i --suffix=B $size))"
        fi
    fi
done

echo ""
echo "🔍 Checking for common issues..."
echo ""

# Check for localhost references (common mistake)
if grep -r "localhost" *.js *.html 2>/dev/null | grep -v "// " | grep -v "Binary" > /dev/null; then
    echo -e "${YELLOW}⚠${NC} Warning: Found 'localhost' references in code (may be intentional)"
else
    echo -e "${GREEN}✓${NC} No localhost references found"
fi

# Check for console.log (should exist for debugging)
if grep -r "console.log" *.js 2>/dev/null > /dev/null; then
    echo -e "${GREEN}✓${NC} Debug logging present"
else
    echo -e "${YELLOW}⚠${NC} No console.log statements found"
fi

# Check for Tailwind CDN in popup.html
if grep -q "cdn.tailwindcss.com" popup.html; then
    echo -e "${GREEN}✓${NC} Tailwind CSS CDN found in popup.html"
else
    echo -e "${RED}✗${NC} Tailwind CSS CDN not found in popup.html"
    ((ERRORS++))
fi

echo ""
echo "=================================================="

if [ $ERRORS -eq 0 ]; then
    echo -e "${GREEN}✅ All checks passed! Extension is ready to load.${NC}"
    echo ""
    echo "Next steps:"
    echo "1. Open Chrome and go to: chrome://extensions/"
    echo "2. Enable 'Developer mode' (toggle in top-right)"
    echo "3. Click 'Load unpacked'"
    echo "4. Select this directory: $(pwd)"
    echo ""
    echo "📖 See INSTALLATION.md for detailed instructions"
else
    echo -e "${RED}❌ Found $ERRORS error(s). Please fix them before loading the extension.${NC}"
    echo ""
    if [ ! -f "icons/icon16.png" ] || [ ! -f "icons/icon48.png" ] || [ ! -f "icons/icon128.png" ]; then
        echo "💡 To create icon files, run:"
        echo "   python3 create_icons.py"
    fi
fi

echo ""
