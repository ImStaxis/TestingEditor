use bollard::container::{ListContainersOptions, StartContainerOptions, StopContainerOptions, LogsOptions};
use bollard::Docker;
use serde::{Deserialize, Serialize};
use futures_util::stream::StreamExt;

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct DockerContainerInfo {
    pub id: String,
    pub names: Vec<String>,
    pub image: String,
    pub status: String,
    pub state: String,
    pub ports: Vec<String>,
}

fn get_docker_instance() -> Result<Docker, String> {
    #[cfg(windows)]
    {
        Docker::connect_with_named_pipe_defaults().map_err(|e| format!("Docker connection error: {e}"))
    }
    #[cfg(not(windows))]
    {
        Docker::connect_with_socket_defaults().map_err(|e| format!("Docker connection error: {e}"))
    }
}

pub async fn list_containers() -> Result<Vec<DockerContainerInfo>, String> {
    let docker = get_docker_instance()?;
    let mut filters = std::collections::HashMap::new();
    filters.insert("status", vec!["running", "paused", "exited", "created"]);

    let options = Some(ListContainersOptions {
        all: true,
        filters,
        ..Default::default()
    });

    let containers = docker.list_containers(options).await.map_err(|e| e.to_string())?;

    let list = containers.into_iter().map(|c| {
        let ports = c.ports.unwrap_or_default().into_iter().map(|p| {
            let typ_str = p.typ.map(|t| format!("{t:?}")).unwrap_or_else(|| "tcp".into());
            format!("{}:{}->{}/{}", p.ip.unwrap_or_default(), p.public_port.unwrap_or(0), p.private_port, typ_str)
        }).collect();

        DockerContainerInfo {
            id: c.id.unwrap_or_default(),
            names: c.names.unwrap_or_default(),
            image: c.image.unwrap_or_default(),
            status: c.status.unwrap_or_default(),
            state: c.state.unwrap_or_default(),
            ports,
        }
    }).collect();

    Ok(list)
}

pub async fn start_container(id: &str) -> Result<(), String> {
    let docker = get_docker_instance()?;
    docker.start_container(id, None::<StartContainerOptions<String>>).await.map_err(|e| e.to_string())?;
    Ok(())
}

pub async fn stop_container(id: &str) -> Result<(), String> {
    let docker = get_docker_instance()?;
    docker.stop_container(id, Some(StopContainerOptions { t: 10 })).await.map_err(|e| e.to_string())?;
    Ok(())
}

pub async fn restart_container(id: &str) -> Result<(), String> {
    let docker = get_docker_instance()?;
    docker.restart_container(id, None).await.map_err(|e| e.to_string())?;
    Ok(())
}

pub async fn get_container_logs(id: &str, tail: usize) -> Result<String, String> {
    let docker = get_docker_instance()?;
    let options = Some(LogsOptions::<String> {
        stdout: true,
        stderr: true,
        tail: tail.to_string(),
        ..Default::default()
    });

    let mut logs_stream = docker.logs(id, options);
    let mut output = String::new();

    while let Some(msg) = logs_stream.next().await {
        if let Ok(chunk) = msg {
            output.push_str(&chunk.to_string());
        }
    }

    Ok(output)
}
