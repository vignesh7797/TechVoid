#!/bin/bash

# TechVoid Template Packaging Script
# This script packages the template for distribution

echo "🚀 TechVoid Template Packaging Script"
echo "======================================"
echo ""

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Template information
TEMPLATE_NAME="TechVoid"
VERSION="1.0.0"
OUTPUT_DIR="./dist"
PACKAGE_NAME="techvoid-template-v${VERSION}.zip"

# Check if zip is available
if ! command -v zip &> /dev/null; then
    echo -e "${RED}❌ Error: 'zip' command not found${NC}"
    echo "Please install zip utility first"
    exit 1
fi

echo -e "${BLUE}📦 Preparing to package ${TEMPLATE_NAME} v${VERSION}${NC}"
echo ""

# Create dist directory if it doesn't exist
mkdir -p "$OUTPUT_DIR"

# Clean previous builds
echo -e "${YELLOW}🧹 Cleaning previous builds...${NC}"
rm -rf .next
rm -rf node_modules
rm -f "${OUTPUT_DIR}/${PACKAGE_NAME}"

# Create the package
echo -e "${YELLOW}📦 Creating package...${NC}"
echo ""

# Package the template
zip -r "${OUTPUT_DIR}/${PACKAGE_NAME}" . \
    -x "*.git*" \
    -x "*node_modules*" \
    -x "*.next*" \
    -x "*dist*" \
    -x "*.DS_Store*" \
    -x "*package-template.sh" \
    -x "*.env*" \
    -x "*npm-debug.log*" \
    -x "*yarn-debug.log*" \
    -x "*yarn-error.log*" \
    -x "*.vscode*" \
    -x "*.idea*"

# Check if packaging was successful
if [ $? -eq 0 ]; then
    FILE_SIZE=$(du -h "${OUTPUT_DIR}/${PACKAGE_NAME}" | cut -f1)
    echo ""
    echo -e "${GREEN}✅ Success! Template packaged successfully${NC}"
    echo ""
    echo "📄 Package Details:"
    echo "   Name: ${PACKAGE_NAME}"
    echo "   Location: ${OUTPUT_DIR}/${PACKAGE_NAME}"
    echo "   Size: ${FILE_SIZE}"
    echo ""
    echo -e "${GREEN}✨ Ready for distribution!${NC}"
    echo ""
    echo "📋 Next Steps:"
    echo "   1. Test the package by extracting it"
    echo "   2. Run 'npm install' in extracted folder"
    echo "   3. Verify all features work"
    echo "   4. Upload to marketplace"
    echo ""
else
    echo ""
    echo -e "${RED}❌ Error: Packaging failed${NC}"
    exit 1
fi

# Show package contents summary
echo -e "${BLUE}📦 Package Contents:${NC}"
unzip -l "${OUTPUT_DIR}/${PACKAGE_NAME}" | grep -E "\.md$|\.tsx?$|\.json$|\.ts$|\.css$" | head -20
echo "   ... and more"
echo ""

# Create checksums
echo -e "${YELLOW}🔐 Generating checksums...${NC}"
if command -v shasum &> /dev/null; then
    shasum -a 256 "${OUTPUT_DIR}/${PACKAGE_NAME}" > "${OUTPUT_DIR}/${PACKAGE_NAME}.sha256"
    echo -e "${GREEN}✅ SHA256 checksum created${NC}"
elif command -v sha256sum &> /dev/null; then
    sha256sum "${OUTPUT_DIR}/${PACKAGE_NAME}" > "${OUTPUT_DIR}/${PACKAGE_NAME}.sha256"
    echo -e "${GREEN}✅ SHA256 checksum created${NC}"
else
    echo -e "${YELLOW}⚠️  Checksum tool not found, skipping${NC}"
fi

echo ""
echo -e "${GREEN}🎉 Packaging complete!${NC}"
echo ""
