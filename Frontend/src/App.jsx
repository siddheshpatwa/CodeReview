import { useState, useEffect } from 'react'
import "prismjs/themes/prism-tomorrow.css"
import prism from "prismjs"
import Editor from 'react-simple-code-editor'
import './App.css'
import axios from 'axios'
import Markdown from 'react-markdown';
import rehypeHighlight from "rehype-highlight";
import "highlight.js/styles/github-dark.css";
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000'

function App() {
 const [code, setCode] = useState(`function sum(){
              return 1 + 1;
              }`)
  const [review, setReview] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
useEffect(() => {
prism.highlightAll()
},[])
async function reviewCode(){
setIsLoading(true)
setError('')
try {
  const response = await axios.post(`${API_BASE_URL}/ai/get-review`, { code })
  if (typeof response.data.response !== 'string') {
    throw new Error('Unexpected response from the review API')
  }
  setReview(response.data.response)
} catch (requestError) {
  const { code, message } = requestError.response?.data || {}
  const status = requestError.response?.status
  if (message) {
    setError(`${code ? `${code}: ` : ''}${message}${status ? ` (HTTP ${status})` : ''}`)
  } else if (requestError.request) {
    setError('Unable to reach the review server. Check that the backend is running.')
  } else {
    setError(requestError.message || 'Unable to get a review')
  }
} finally {
  setIsLoading(false)
}
}
  return (
    <>
    <main>
      <div className="left">
        <div className='code'>
        <Editor
  value={code}
  onValueChange={value => setCode(value)}
  highlight={code => prism.highlight(code, prism.languages.javascript , 'javascript')}
  padding={10}
  style={{
    fontFamily: '"Fira code", "Fira Mono", monospace',
    fontSize: 16,
    height: 'auto',
    minHeight: '100%',
    width: '100%',
    overflow: 'visible'
  }}
/>
        </div>
        <button className='review' onClick={reviewCode} disabled={isLoading}>
  {isLoading ? 'Reviewing...' : 'Review'}
        </button>
        </div>
      <div className="right">
        {error ? (
          <p className="error" role="alert">{error}</p>
        ) : isLoading ? (
          <div className="loading" role="status" aria-live="polite">
            <span className="spinner" aria-hidden="true" />
            Getting your AI review...
          </div>
        ) : (
          <Markdown rehypePlugins={[ rehypeHighlight ]}>
            {review || 'No review yet.'}
          </Markdown>
        )}
      </div>
    </main>
    </>
  )
}

export default App
