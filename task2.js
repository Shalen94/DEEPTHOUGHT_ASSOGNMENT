// Change this to the task you want to show
const TASK_ID = 18882; // example task id

fetch("./project.json")
  .then(response => response.json())
  .then(data => {
    const tasks = data.tasks;

    // Find the required task
    const task = tasks.find(t => t.task_id === TASK_ID);

    if (!task) {
      document.getElementById("task-title").innerText = "Task Not Found";
      return;
    }

    // Set task title & description
    document.getElementById("task-title").innerText = task.task_title;
    document.getElementById("task-desc").innerText = task.task_description;

    const container = document.getElementById("assets-container");

    // Render all assets
    task.assets.forEach(asset => {
      container.innerHTML += createAssetComponent(asset);
    });
  })
  .catch(error => {
    console.error("Error loading JSON:", error);
  });


// ✅ Reusable Asset Component
function createAssetComponent(asset) {

  // Different rendering based on asset type
  switch (asset.asset_type) {

    case "video":
      return `
        <div class="asset-card">
          <h3>${asset.asset_title}</h3>
          <p>${asset.asset_description}</p>
          <iframe src="${asset.asset_content}" allowfullscreen></iframe>
        </div>
      `;

    case "article":
      return `
        <div class="asset-card">
          <h3>${asset.asset_title}</h3>
          <p>${asset.asset_description}</p>
        </div>
      `;

    case "input":
      return `
        <div class="asset-card">
          <h3>${asset.asset_title}</h3>
          <p>${asset.asset_description}</p>
          <textarea placeholder="Enter your response here..."></textarea>
        </div>
      `;

    default:
      return `
        <div class="asset-card">
          <h3>${asset.asset_title}</h3>
          <p>${asset.asset_description}</p>
        </div>
      `;
  }
}
