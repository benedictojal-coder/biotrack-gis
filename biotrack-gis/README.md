BioTrack Africa — Entomological GIS Monitor

BioTrack Africa is a full-stack geospatial web application for tracking, analyzing, and visualizing entomological trap data at scale. The system is designed to support research-driven insect monitoring initiatives and is inspired by large-scale entomological programs such as those led by icipe.

The platform enables researchers to explore insect species distribution across geographic locations using an interactive map backed by a high-performance spatial database.

Project Overview

BioTrack Africa addresses the challenge of managing and visualizing spatial insect surveillance data. It allows users to store, query, and analyze trap locations and insect counts using a live PostGIS backend, delivering fast spatial queries and real-time insights through an interactive web interface.

The application follows a containerized architecture, ensuring consistency, portability, and ease of deployment across environments.

Core Features

Interactive Spatial Visualization
Real-time geospatial mapping using React-Leaflet, enabling intuitive exploration of insect trap locations and species distribution.

Geospatial Data Persistence
Accurate storage and querying of coordinates using PostgreSQL with PostGIS, optimized for spatial indexing and distance-based filtering.

Containerized Infrastructure
Fully orchestrated with Docker and Docker Compose, simplifying setup, scaling, and environment management.

Real-time Analytics
Automated aggregation of insect counts and identification of active monitoring sites directly from spatial queries.

 Tech Stack
Layer	Technology	Purpose
Frontend	React.js, Tailwind CSS	UI/UX and state management
Mapping	Leaflet.js / React-Leaflet	Geospatial rendering
API	Node.js, Express	RESTful service layer
Database	PostgreSQL + PostGIS	Spatial data persistence
DevOps	Docker, Docker Compose	Environment orchestration

Getting Started
Prerequisites

Docker & Docker Compose

Node.js (v20+)

Installation & Setup

Clone the repository

git clone https://github.com/your-username/biotrack-gis.git
cd biotrack-gis


Launch the backend environment

docker-compose up --build -d


Initialize the spatial database

docker exec -it biotrack_api node seed.js


Run the frontend

npm install
npm run dev

Data Architecture

The system uses GeoJSON as the standard data interchange format between the API and frontend.
Spatial queries—including coordinate transformations, proximity searches, and aggregation—are optimized within PostgreSQL/PostGIS to ensure performance at scale.

Future Roadmap

Temporal Filtering
Analyze species distribution across specific date ranges and seasons.

Heatmap Integration
Visualize high-density insect activity zones and emerging hotspots.

Mobile Data Collection
Secure API endpoints for field researchers to submit trap data via mobile devices.

