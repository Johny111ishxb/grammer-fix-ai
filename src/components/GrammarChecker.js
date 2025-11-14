import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Link } from 'react-router-dom';
import { Copy, Check } from 'lucide-react';
// import Lottie from 'lottie-react';
// import loadingAnimation from '../Loading.lottie';

const GrammarChecker = () => {
  const [text, setText] = useState('');
  const [correctedText, setCorrectedText] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);
  const { currentUser, userProfile, updateLetterCount } = useAuth();

  const countLetters = (text) => {
    return text.length;
  };

  const letterCount = countLetters(text);
  const guestLimit = 10000;
  const signedUserLimit = 100000;
  const currentLimit = !currentUser ? guestLimit : (!userProfile?.isPro ? signedUserLimit : Infinity);
  
  const isOverLimit = !userProfile?.isPro && letterCount > currentLimit;
  const isOverTotalLimit = !userProfile?.isPro && userProfile && (userProfile.lettersUsed || 0) >= (userProfile.letterLimit || 100000);
  const dailyRequestLimit = 5;
  const isOverRequestLimit = currentUser && userProfile && !userProfile?.isPro && (userProfile.dailyRequests || 0) >= dailyRequestLimit;

  const handleCopyText = async () => {
    try {
      await navigator.clipboard.writeText(correctedText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error('Failed to copy text:', error);
    }
  };

  const handleFixGrammar = async () => {
    if (!currentUser && letterCount > guestLimit) {
      setError(`Guest users can only check up to ${guestLimit.toLocaleString()} characters at once. Sign up for free to get ${signedUserLimit.toLocaleString()} characters per check.`);
      return;
    }

    if (currentUser && !userProfile?.isPro && letterCount > signedUserLimit) {
      setError(`Free users can only check up to ${signedUserLimit.toLocaleString()} characters at once. Upgrade to Pro for unlimited access.`);
      return;
    }

    if (currentUser && isOverTotalLimit) {
      setError('You have reached your monthly letter limit. Upgrade to Pro for unlimited access.');
      return;
    }

    if (currentUser && isOverRequestLimit) {
      setError('You have reached your daily request limit (5 requests per day). Upgrade to Pro for unlimited requests.');
      return;
    }

    if (!text.trim()) {
      setError('Please enter some text to check');
      return;
    }

    try {
      setLoading(true);
      setError('');
      
      // Try Gemini API first, fallback to LanguageTool if needed
      let correctedResult;
      try {
        correctedResult = await callGeminiAPI(text);
      } catch (geminiError) {
        console.log('Gemini API failed, trying LanguageTool...', geminiError);
        correctedResult = await callLanguageToolAPI(text);
      }
      setCorrectedText(correctedResult);
      
      // Update letter count for logged-in users
      if (currentUser && updateLetterCount) {
        await updateLetterCount(letterCount);
      }
      
    } catch (err) {
      setError('Failed to check grammar. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const callLanguageToolAPI = async (text) => {
    try {
      console.log('Calling LanguageTool API with text:', text.substring(0, 100) + '...');
      
      const response = await fetch('https://api.languagetool.org/v2/check', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: new URLSearchParams({
          text: text,
          language: 'en-US',
          enabledOnly: 'false'
        })
      });

      if (!response.ok) {
        throw new Error(`LanguageTool API request failed: ${response.status}`);
      }

      const data = await response.json();
      console.log('LanguageTool API Response:', data);
      
      if (data.matches && data.matches.length > 0) {
        let correctedText = text;
        
        // Apply corrections from end to start to maintain character positions
        const sortedMatches = data.matches.sort((a, b) => b.offset - a.offset);
        
        for (const match of sortedMatches) {
          if (match.replacements && match.replacements.length > 0) {
            const replacement = match.replacements[0].value;
            const start = match.offset;
            const end = match.offset + match.length;
            correctedText = correctedText.slice(0, start) + replacement + correctedText.slice(end);
          }
        }
        
        console.log('LanguageTool corrected text:', correctedText);
        return correctedText;
      } else {
        console.log('No corrections needed from LanguageTool');
        return text;
      }
    } catch (error) {
      console.error('LanguageTool API Error:', error);
      throw error;
    }
  };

  const callGeminiAPI = async (text) => {
    try {
      const apiKey = process.env.REACT_APP_GEMINI_API_KEY;
      if (!apiKey || apiKey === 'your_gemini_api_key_here') {
        console.error('API key not configured');
        throw new Error('API key not configured');
      }

      console.log('Calling Gemini API with text:', text.substring(0, 100) + '...');
      
      const response = await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': apiKey,
        },
        body: JSON.stringify({
          contents: [{
            parts: [{
              text: `You are a professional grammar checker and editor. Please fix all grammar mistakes, spelling errors, punctuation issues, and improve the clarity and flow of the following text. 

IMPORTANT: Return ONLY the corrected text without any explanations, comments, or additional formatting. Do not add quotes around the response.

Text to fix:
${text}`
            }]
          }],
          generationConfig: {
            temperature: 0.1,
            maxOutputTokens: 2048,
          }
        })
      });

      if (!response.ok) {
        const errorData = await response.json();
        console.error('API Error:', errorData);
        throw new Error(`API request failed: ${response.status}`);
      }

      const data = await response.json();
      console.log('API Response:', data);
      
      if (data.candidates && data.candidates[0] && data.candidates[0].content && data.candidates[0].content.parts && data.candidates[0].content.parts[0]) {
        const correctedText = data.candidates[0].content.parts[0].text.trim();
        console.log('Corrected text:', correctedText);
        return correctedText;
      } else {
        console.error('Unexpected API response structure:', data);
        throw new Error('Invalid API response structure');
      }
    } catch (error) {
      console.error('Gemini API Error:', error);
      
      // Enhanced fallback correction
      const corrected = text
        .replace(/\bi\b/g, 'I')
        .replace(/\bteh\b/g, 'the')
        .replace(/\brecieve\b/g, 'receive')
        .replace(/\boccured\b/g, 'occurred')
        .replace(/\bexcellant\b/g, 'excellent')
        .replace(/\bwere\s+are\b/g, 'we are')
        .replace(/\byour\b(?=\s+(going|coming|doing))/g, "you're")
        .replace(/\bits\b(?=\s+(going|a|the))/g, "it's")
        .replace(/\bto\s+much\b/g, 'too much')
        .replace(/\bto\s+many\b/g, 'too many')
        .replace(/\bthere\s+is\s+many\b/g, 'there are many')
        .replace(/\bwho\s+is\s+they\b/g, 'who are they')
        .replace(/\.([A-Z])/g, '. $1')
        .replace(/([a-z])([A-Z])/g, '$1. $2')
        .replace(/\s+/g, ' ')
        .trim();
        
      console.log('Using fallback correction');
      return corrected;
    }
  };

  const canUseChecker = !currentUser || !isOverTotalLimit;
  
  return (
    <div className="grammar-checker">
      {!currentUser && (
        <div className="usage-stats">
          <div className="usage-info">
            Guest Mode - {guestLimit.toLocaleString()} characters per check limit
          </div>
          <div className="upgrade-prompt">
            <Link to="/signup">Sign up for {signedUserLimit.toLocaleString()} characters per check and tracking</Link>
          </div>
        </div>
      )}

      {currentUser && userProfile && (
        <div className="usage-stats">
          <div className="usage-info">
            {userProfile.isPro ? (
              <span>Pro User - Unlimited Access</span>
            ) : (
              <span>
                Letters used this month: {(userProfile.lettersUsed || 0).toLocaleString()} / {(userProfile.letterLimit || 50000).toLocaleString()}
              </span>
            )}
          </div>
          {!userProfile.isPro && (
            <div className="upgrade-prompt">
              <Link to="/pricing">Upgrade to Pro</Link>
            </div>
          )}
        </div>
      )}

      <div className="text-area-container" style={{ position: 'relative' }}>
        <textarea
          className="text-area"
          placeholder="Paste or type your text here to fix grammar and improve clarity..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          disabled={!canUseChecker}
        />
        <div className={`word-count ${isOverLimit ? 'word-limit-warning' : ''}`}>
          {letterCount.toLocaleString()} characters
          {!userProfile?.isPro && letterCount > currentLimit && ' (Exceeds limit)'}
        </div>
        
        {loading && (
          <div className="loading-overlay">
            <div className="ai-loading-container">
              <div className="loader"></div>
            </div>
            <div className="loading-text">Fixing your grammar...</div>
          </div>
        )}
      </div>

      {error && (
        <div className="error-message" style={{ textAlign: 'center', marginBottom: '20px' }}>
          {error}
        </div>
      )}

      <div className="fix-button-container">
        <button 
          className="btn btn-primary btn-large"
          onClick={handleFixGrammar}
          disabled={loading || !canUseChecker || isOverLimit}
        >
          {loading ? 'FIXING GRAMMAR...' : 'FIX GRAMMAR'}
        </button>
      </div>

      {correctedText && (
        <div className="text-area-container">
          <div className="corrected-text-header">
            <h3>Corrected Text:</h3>
            <button 
              className={`copy-button ${copied ? 'copied' : ''}`}
              onClick={handleCopyText}
            >
              {copied ? <Check size={16} /> : <Copy size={16} />}
              {copied ? 'Copied!' : 'Copy'}
            </button>
          </div>
          <div className="corrected-text-display">
            {correctedText}
          </div>
        </div>
      )}
    </div>
  );
};

export default GrammarChecker;
