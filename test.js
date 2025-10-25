// test.js
// Test script to verify key components of SolanaSentinel
import * as dotenv from 'dotenv';
import { analyzeSocialSentiment } from './server/services/socialSentiment.js';
import { analyzeSolanaProgram } from './server/services/solanaProgram.js';
import { ChatGroq } from '@langchain/groq';
import ResearchBot from './server/agents/researchBot.js';

// Load environment variables
dotenv.config();

async function runTests() {
  console.log('🧪 Running SolanaSentinel component tests...\n');
  
  try {
    // Test 1: Groq API Configuration
    console.log('📊 Testing Groq API configuration...');
    const hasApiKey = !!process.env.GROQ_API_KEY;
    console.log('Groq API Key:', hasApiKey ? '✅ Configured' : '❌ Missing');
    
    // Test 2: ResearchBot Initialization
    console.log('\n📊 Testing ResearchBot initialization...');
    try {
      const bot = new ResearchBot();
      console.log('ResearchBot:', bot ? '✅ Initialized successfully' : '❌ Failed');
    } catch (err) {
      console.log('ResearchBot Error:', err.message);
    }
    
    // Test 3: Solana Program Analysis (Quick test)
    console.log('\n📊 Testing Solana program analysis...');
    console.log('Note: This will attempt to connect to Solana RPC...');
    const programAddress = 'TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA'; // SPL Token Program
    try {
      const llm = new ChatGroq({
        apiKey: process.env.GROQ_API_KEY,
        model: 'llama-3.3-70b-versatile',
        temperature: 0.7
      });
      console.log('Fetching program data... (this may take a moment)');
      const programData = await analyzeSolanaProgram(programAddress, llm, { delayMs: 500 });
      console.log('Program analysis:', programData ? '✅ Success' : '❌ Failed');
    } catch (err) {
      console.log('Program analysis error:', err.message);
      console.log('This is expected if RPC connection fails');
    }
    
    // Test 4: Social Sentiment Analysis (Optional)
    console.log('\n📊 Testing Social sentiment analysis...');
    console.log('Note: This requires Twitter/Discord API keys...');
    try {
      const mockTokenInfo = {
        name: 'Solana',
        symbol: 'SOL',
        token_mint: 'So11111111111111111111111111111111111111112'
      };
      const sentiment = await analyzeSocialSentiment(mockTokenInfo);
      console.log('Social sentiment:', sentiment ? '✅ Success' : '❌ Failed');
    } catch (err) {
      console.log('Social sentiment error:', err.message);
      console.log('This is expected if API keys are not configured');
    }
    
    console.log('\n✅ Basic tests completed');
    console.log('\n💡 To run the full server, use: npm start');
    console.log('💡 To test the API endpoints, use: npm run dev');
    
  } catch (error) {
    console.error('❌ Test error:', error.message);
  }
}

// Run tests
runTests();