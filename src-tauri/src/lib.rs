use tauri::command;
use serde::{Deserialize, Serialize};

#[derive(Serialize, Deserialize)]
struct FileResult {
    path: String,
    data: Vec<u8>,
}

#[command]
async fn open_file() -> Result<Option<FileResult>, String> {
    // For now, return a mock response to get the app running
    Ok(Some(FileResult {
        path: "demo.pdf".to_string(),
        data: vec![],
    }))
}

#[command]
async fn save_file(data: Vec<u8>, suggested_name: Option<String>) -> Result<Option<String>, String> {
    // For now, return a mock response
    Ok(Some("saved.pdf".to_string()))
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
  tauri::Builder::default()
    .invoke_handler(tauri::generate_handler![open_file, save_file])
    .setup(|app| {
      if cfg!(debug_assertions) {
        app.handle().plugin(
          tauri_plugin_log::Builder::default()
            .level(log::LevelFilter::Info)
            .build(),
        )?;
      }
      Ok(())
    })
    .run(tauri::generate_context!())
    .expect("error while running tauri application");
}
