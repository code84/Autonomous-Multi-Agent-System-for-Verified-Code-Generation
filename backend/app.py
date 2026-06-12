from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from agents import run_agentic_loop

app = FastAPI(title="Autonomous Multi-Agent System for Verified Code Generation")

# Configure CORS so your React frontend (localhost:3000) can securely communicate with it
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allows standard cross-origin request configurations
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class GenerationRequest(BaseModel):
    prompt: str

@app.get("/api/health")
def health_check():
    """Simple verification route to confirm server status."""
    return {"status": "operational", "engine": "Autonomous Multi-Agent Core"}

@app.post("/api/generate")
def generate_code_endpoint(request: GenerationRequest):
    """Triggers the agentic reflection loop based on user input."""
    if not request.prompt.strip():
        raise HTTPException(status_code=400, detail="Prompt field cannot be blank.")
    
    try:
        logs, final_code = run_agentic_loop(request.prompt)
        return {
            "success": True,
            "logs": logs,
            "code": final_code
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("app:app", host="127.0.0.1", port=8000, reload=True)