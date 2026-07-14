from crewai import Task
from agents import resume_writer, ats_reviewer, career_coach


resume_task = Task(
    description="""
    Create an ATS-friendly resume.

    Student Profile:
    {student_profile}

    Job Description:
    {job_description}

    Use the above information to create a professional resume in Markdown format.
    Do not ask for more information.
    Generate the resume using the available details.
    """,
    expected_output="A complete ATS-friendly resume in Markdown format.",
    agent=resume_writer
)


ats_review_task = Task(
    description="""
    Review the resume created by the previous task.

    Provide:
    - ATS score
    - Keyword analysis
    - Strengths
    - Weaknesses
    - Suggestions

    Student Profile:
    {student_profile}

    Job Description:
    {job_description}
    """,
    expected_output="An ATS report with score and suggestions.",
    agent=ats_reviewer
)


improvement_task = Task(
    description="""
    Analyze the ATS report.
    Suggest missing skills, certifications, and a roadmap to improve the resume.
    """,
    expected_output="A detailed improvement plan.",
    agent=career_coach
)