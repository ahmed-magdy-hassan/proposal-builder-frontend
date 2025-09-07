#!/bin/bash

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

echo -e "${BLUE}🔧 Voima Proposal Builder - Lint Fix Script${NC}"
echo -e "${BLUE}===========================================${NC}"

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    echo -e "${RED}❌ Error: package.json not found. Please run this script from the project root.${NC}"
    exit 1
fi

# Function to run command and check exit code
run_command() {
    local cmd="$1"
    local description="$2"
    
    echo -e "${YELLOW}🔄 $description...${NC}"
    
    if eval "$cmd"; then
        echo -e "${GREEN}✅ $description completed successfully${NC}"
        return 0
    else
        echo -e "${RED}❌ $description failed${NC}"
        return 1
    fi
}

# Step 1: Run Prettier to format code
echo -e "\n${BLUE}Step 1: Formatting code with Prettier${NC}"
run_command "npx prettier --write ." "Code formatting"

# Step 2: Run ESLint with --fix to auto-fix issues
echo -e "\n${BLUE}Step 2: Fixing ESLint issues${NC}"
run_command "npx eslint . --ext .js,.jsx,.ts,.tsx --fix" "ESLint auto-fix"

# Step 3: Check for remaining ESLint issues
echo -e "\n${BLUE}Step 3: Checking for remaining ESLint issues${NC}"
echo -e "${YELLOW}🔄 Running ESLint check...${NC}"

if npx eslint . --ext .js,.jsx,.ts,.tsx; then
    echo -e "${GREEN}✅ No ESLint issues found!${NC}"
else
    echo -e "${YELLOW}⚠️  Some ESLint issues remain that require manual fixing${NC}"
    echo -e "${YELLOW}   Run 'npm run lint' to see details${NC}"
fi

# Step 4: TypeScript type checking
echo -e "\n${BLUE}Step 4: TypeScript type checking${NC}"
run_command "npx tsc --noEmit" "TypeScript type checking"

# Summary
echo -e "\n${BLUE}===========================================${NC}"
echo -e "${GREEN}🎉 Lint fix process completed!${NC}"
echo -e "\n${YELLOW}Next steps:${NC}"
echo -e "  • Run 'npm run lint' to check for remaining issues"
echo -e "  • Run 'npm run build' to verify everything compiles"
echo -e "  • Commit your changes: 'git add . && git commit -m \"fix: lint and format code\"'"
echo -e "\n${BLUE}Happy coding! 🚀${NC}"
