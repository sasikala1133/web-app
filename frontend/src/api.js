// src/api.js
const API_URL = "http://localhost:8000";

export async function register(data) {
  return fetch(`${API_URL}/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  }).then(res => res.json());
}

export async function login(data) {
  return fetch(`${API_URL}/login`, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams(data),
  }).then(res => res.json());
}

export async function getProfile(token) {
  return fetch(`${API_URL}/profile`, {
    headers: { Authorization: `Bearer ${token}` },
  }).then(res => res.json());
}

export async function updateProfile(data, token) {
  return fetch(`${API_URL}/profile`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  }).then(res => res.json());
}

export async function getTasks(token) {
  return fetch(`${API_URL}/tasks`, {
    headers: { Authorization: `Bearer ${token}` },
  }).then(res => res.json());
}

export async function createTask(data, token) {
  return fetch(`${API_URL}/tasks`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  }).then(res => res.json());
}

export async function updateTask(id, data, token) {
  return fetch(`${API_URL}/tasks/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  }).then(res => res.json());
}

export async function deleteTask(id, token) {
  return fetch(`${API_URL}/tasks/${id}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  }).then(res => res.json());
}
