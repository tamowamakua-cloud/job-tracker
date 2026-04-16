let jobs = JSON.parse(localStorage.getItem("jobs")) || [];

const jobForm = document.getElementById("jobForm");
const jobList = document.getElementById("jobList");
const filter = document.getElementById("filter");

let editIndex = null;

function saveData() {
  localStorage.setItem("jobs", JSON.stringify(jobs));
}

function renderJobs() {
  jobList.innerHTML = "";

  let filtered = jobs;
  if (filter.value !== "All") {
    filtered = jobs.filter(job => job.status === filter.value);
  }

  filtered.forEach((job, index) => {
    jobList.innerHTML += `
      <div class="job status-${job.status}">
        <span><b>Company:</b> ${job.company}</span>
        <span><b>Role:</b> ${job.role}</span>
        <span><b>Date:</b> ${job.date}</span>
        <span><b>Status:</b> ${job.status}</span>

        <div class="actions">
          <button class="edit" onclick="editJob(${index})">Edit</button>
          <button class="delete" onclick="deleteJob(${index})">Delete</button>
        </div>
      </div>
    `;
  });

  saveData();
}

jobForm.addEventListener("submit", function(e) {
  e.preventDefault();

  const newJob = {
    company: company.value,
    role: role.value,
    date: date.value,
    status: status.value
  };

  if (editIndex === null) {
    jobs.push(newJob);
  } else {
    jobs[editIndex] = newJob;
    editIndex = null;
  }

  jobForm.reset();
  renderJobs();
});

function deleteJob(index) {
  jobs.splice(index, 1);
  renderJobs();
}

function editJob(index) {
  const job = jobs[index];

  company.value = job.company;
  role.value = job.role;
  date.value = job.date;
  status.value = job.status;

  editIndex = index;
}

filter.addEventListener("change", renderJobs);

renderJobs();