use tauri::command;
use serde::{Deserialize, Serialize};
use std::fs;
use rfd::FileDialog;

#[derive(Serialize, Deserialize)]
struct FileResult {
    path: String,
    data: Vec<u8>,
}

#[command]
async fn open_file() -> Result<Option<FileResult>, String> {
    let file_path = FileDialog::new()
        .add_filter("PDF files", &["pdf"])
        .add_filter("All files", &["*"])
        .pick_file();

    match file_path {
        Some(path) => {
            match fs::read(&path) {
                Ok(data) => Ok(Some(FileResult {
                    path: path.to_string_lossy().to_string(),
                    data,
                })),
                Err(e) => Err(format!("Failed to read file: {}", e)),
            }
        }
        None => Ok(None), // User cancelled
    }
}

#[command]
async fn save_file(data: Vec<u8>, suggested_name: Option<String>) -> Result<Option<String>, String> {
    let file_path = FileDialog::new()
        .add_filter("PDF files", &["pdf"])
        .add_filter("All files", &["*"])
        .set_file_name(&suggested_name.unwrap_or_else(|| "document.pdf".to_string()))
        .save_file();

    match file_path {
        Some(path) => {
            match fs::write(&path, data) {
                Ok(_) => Ok(Some(path.to_string_lossy().to_string())),
                Err(e) => Err(format!("Failed to save file: {}", e)),
            }
        }
        None => Ok(None), // User cancelled
    }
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
