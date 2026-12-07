const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
const PORT = 3000;
const freelancers = [
  {
    id: 1,
    name: "Aisha Khan",
    title: "Frontend Developer",
    category: "Development",
    location: "Chennai, India",
    hourlyRate: 25,
    rating: 4.8,
    skills: ["React", "JavaScript", "CSS"],
  },
  {
    id: 2,
    name: "Raj Patel",
    title: "Backend Developer",
    category: "Development",
    location: "Bangalore, India",
    hourlyRate: 30,
    rating: 4.9,
    skills: ["Node.js", "Python", "PostgreSQL"],
  },
  {
    id: 3,
    name: "Sofia Garcia",
    title: "UI/UX Designer",
    category: "Design",
    location: "Madrid, Spain",
    hourlyRate: 35,
    rating: 4.7,
    skills: ["Figma", "Adobe XD", "Prototyping"],
  },
  {
    id: 4,
    name: "Priya Sharma",
    title: "Content Writer",
    category: "Writing",
    location: "Mumbai, India",
    hourlyRate: 20,
    rating: 4.8,
    skills: ["Blog Writing", "SEO", "Copywriting"],
  },
];

app.get("/api/health", (request, response) => {
  response.status(200).json({
    status: "ok",
    message: "Freelancer Marketplace API is running",
  });
});

app.get("/api/freelancers", (request, response) => {
  response.status(200).json(freelancers);
});

app.get("/api/freelancers/:id", (request, response) => {
  const freelancerId = Number(request.params.id);

  const freelancer = freelancers.find((person) => person.id === freelancerId);

  if (!freelancer) {
    return response.status(404).json({
      message: "Freelancer not found",
    });
  }

  response.status(200).json(freelancer);
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
