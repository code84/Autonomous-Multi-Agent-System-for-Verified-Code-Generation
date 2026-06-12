import os
from groq import Groq
from dotenv import load_dotenv

load_dotenv()

# Initialize the Groq API client
API_KEY = os.getenv("GROQ_API_KEY")
if not API_KEY:
    raise ValueError("CRITICAL ERROR: GROQ_API_KEY is missing from your .env file!")

client = Groq(api_key=API_KEY)
# We use Llama 3 70B because it is exceptionally smart for coding and code review
MODEL = "llama-3.3-70b-versatile"

# Define robust system personalities (Unchanged)
CODER_SYSTEM_PROMPT = """
You are an elite Software Engineer. Your sole purpose is to write exceptionally clean, 
well-structured, and highly efficient Python code based on user specifications. 
- You must always include comprehensive exception handling (try-except blocks).
- Always include clear, brief docstrings and inline comments.
- Do not explain your thought process outside the code; return ONLY the executable Python script inside markdown formatting.
- If a Senior Reviewer gives you feedback on bugs, fix them completely without introducing new problems.
"""

REVIEWER_SYSTEM_PROMPT = """
You are a pragmatic Senior QA Engineer and Code Reviewer. Your task is to analyze the provided code for critical structural bugs, syntax violations, missing imports, and lack of basic exception handling.
- Do NOT nitpick. Ignore highly improbable edge cases (e.g., checking if standard libraries are installed, checking if an integer is excessively large, or complaining about standard print/logging statements).
- If the code contains critical, breaking structural flaws, reply with specific bullet-point issues starting with 'CRITIQUE:'.
- If the code is generally functional, safe, structurally sound, and accomplishes the user's goal, you MUST reply with exactly one word: 'PASSED'.
- Do not write any code yourself. Be strict on bugs, but reasonable on edge cases.
"""

def clean_code_markdown(raw_text: str) -> str:
    """Helper utility to extract clean python code strings out of LLM responses."""
    if "```python" in raw_text:
        return raw_text.split("```python")[1].split("```")[0].strip()
    elif "```" in raw_text:
        return raw_text.split("```")[1].split("```")[0].strip()
    return raw_text.strip()

def run_agentic_loop(user_prompt: str, max_iterations: int = 3):
    """Executes the multi-agent reflection loop using Groq LPUs."""
    execution_logs = []
    
    execution_logs.append("System: Orchestrating Llama-3 agentic models via Groq LPUs...")
    execution_logs.append("Coder_Agent: Analyzing task criteria and building initial codebase...")
    
    # Iteration 1: Initial Generation
    coder_response = client.chat.completions.create(
        model=MODEL,
        messages=[
            {"role": "system", "content": CODER_SYSTEM_PROMPT},
            {"role": "user", "content": f"Task: Generate Python code for: {user_prompt}"}
        ],
        temperature=0.2
    )
    current_code = clean_code_markdown(coder_response.choices[0].message.content)

    for iteration in range(1, max_iterations + 1):
        execution_logs.append(f"System: Loop Iteration [{iteration}/{max_iterations}] launched.")
        execution_logs.append("Reviewer_Agent: Auditing code structure for optimization and safety...")
        
        # Reviewer assesses the code
        reviewer_response = client.chat.completions.create(
            model=MODEL,
            messages=[
                {"role": "system", "content": REVIEWER_SYSTEM_PROMPT},
                {"role": "user", "content": f"Review this code carefully:\n\n{current_code}"}
            ],
            temperature=0.1
        )
        review_result = reviewer_response.choices[0].message.content.strip()

        if "PASSED" in review_result:
            execution_logs.append("Reviewer_Agent: Check passed. No optimization gaps or structural defects found.")
            execution_logs.append("Success: Validation finalized successfully.")
            return execution_logs, current_code
        else:
            critique = review_result.replace("CRITIQUE:", "").strip()
            execution_logs.append(f"Reviewer_Agent: Defect Detected! Details:\n{critique}")
            
            if iteration == max_iterations:
                execution_logs.append("System: Maximum iteration limit reached. Compiling best effort revision.")
                break
                
            execution_logs.append("Coder_Agent: Review received. Implementing code patches and adjusting logic...")
            
            # Feed the critique back to the coder for rewriting
            coder_response = client.chat.completions.create(
                model=MODEL,
                messages=[
                    {"role": "system", "content": CODER_SYSTEM_PROMPT},
                    {"role": "user", "content": f"Your previous code was flagged with issues. Please fix them completely.\n\nCritique:\n{critique}\n\nOriginal Code:\n{current_code}"}
                ],
                temperature=0.2
            )
            current_code = clean_code_markdown(coder_response.choices[0].message.content)

    return execution_logs, current_code