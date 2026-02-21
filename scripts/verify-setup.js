#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

console.log('\n🎬 CinemaHub - Setup Verification\n');
console.log('=' .repeat(50));

// Check .env.local
const envLocalPath = path.join(__dirname, '..', '.env.local');
const envLocalExists = fs.existsSync(envLocalPath);

if (envLocalExists) {
  const envContent = fs.readFileSync(envLocalPath, 'utf-8');
  const hasApiKey = envContent.includes('NEXT_PUBLIC_TMDB_API_KEY');
  
  console.log('\n✓ .env.local file found');
  
  if (hasApiKey) {
    const match = envContent.match(/NEXT_PUBLIC_TMDB_API_KEY=(.+)/);
    const apiKey = match ? match[1].trim() : '';
    
    if (apiKey && apiKey !== 'your_api_key_here' && apiKey.length > 10) {
      console.log('✓ TMDB API Key is configured');
      console.log(`  Key length: ${apiKey.length} characters`);
      console.log('\n✅ Setup looks good! Run: pnpm dev');
    } else {
      console.log('✗ TMDB API Key appears to be empty or invalid');
      console.log('\n📝 Please add your API key to .env.local');
    }
  } else {
    console.log('✗ NEXT_PUBLIC_TMDB_API_KEY not found in .env.local');
  }
} else {
  console.log('\n✗ .env.local file NOT found');
  console.log('\n📝 Create .env.local in the project root with:');
  console.log('   NEXT_PUBLIC_TMDB_API_KEY=your_key_here\n');
}

console.log('\n' + '='.repeat(50));
console.log('\n📚 Setup Resources:');
console.log('   • API_SETUP.md - Complete setup guide');
console.log('   • Get API key: https://www.themoviedb.org/settings/api');
console.log('   • Docs: https://developer.themoviedb.org/docs\n');
