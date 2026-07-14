from crewai import Crew, Process
from agents import resume_writer, ats_reviewer, career_coach
from tasks import resume_task, ats_review_task, improvement_task

resume_crew = Crew(
    agents=[
        resume_writer,
        ats_reviewer,
        career_coach
    ],
    tasks=[
        resume_task,
        ats_review_task,
        improvement_task
    ],
    process=Process.sequential,
    verbose=True
)