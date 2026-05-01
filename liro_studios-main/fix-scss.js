const fs = require('fs');
const path = require('path');
const dir = '/Users/wsploffi/Documents/Liro-complete/liro_studios-main/public/assets/scss/layout/pages/';

const files = fs.readdirSync(dir).filter(f => f.endsWith('.scss'));
for (const file of files) {
  const filePath = path.join(dir, file);
  let content = fs.readFileSync(filePath, 'utf8');
  let originalLength = content.length;
  
  // Fix the concatenated `@use` without newline
  content = content.replace(/\}[ \t]*@use '\.\.\/\.\.\/utils' as \*;/g, '}\n');
  content = content.replace(/\}[ \t]*@use '\.\.\/utils' as \*;/g, '}\n');
  
  // Remove all other @use that might be anywhere
  content = content.replace(/@use '\.\.\/\.\.\/utils' as \*;/g, '');
  content = content.replace(/@use '\.\.\/utils' as \*;/g, '');
  
  // Prepend the @use line at the top
  content = `@use '../../utils' as *;\n` + content;
  
  if (content.length !== originalLength || true) {
     fs.writeFileSync(filePath, content, 'utf8');
     console.log(`Fixed ${file}`);
  }
}
