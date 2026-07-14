from fastapi import FastAPI
from crew import resume_crew
from fastapi.middleware.cors import CORSMiddleware


app = FastAPI(title="AI Resume Builder API")
app = FastAPI(title="AI Resume Builder API")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def home():
    return {"message": "AI Resume Builder API is running"}


@app.post("/generate-resume")
def generate_resume():

    with open("inputs/student_profile.txt", "r", encoding="utf-8") as f:
        student_profile = f.read()

    with open("inputs/job_description.txt", "r", encoding="utf-8") as f:
        job_description = f.read()

    # Debug check
    print("STUDENT PROFILE:")
    print(student_profile)

    print("\nJOB DESCRIPTION:")
    print(job_description)

    result = resume_crew.kickoff(
        inputs={
            "student_profile": student_profile,
            "job_description": job_description
        }
    )

    return {
        "resume": result.tasks_output[0].raw,
        "ats_report": result.tasks_output[1].raw,
        "improvement_plan": result.tasks_output[2].raw
    }