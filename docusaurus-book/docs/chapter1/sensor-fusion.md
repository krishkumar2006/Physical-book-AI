---
title: Lesson 2 - Processing Sensor Data
sidebar_position: 7
---

# Lesson 2 - Processing Sensor Data

In this lesson, we'll implement practical algorithms for processing sensor data and extracting meaningful information from raw measurements. Building on our understanding of sensor types and characteristics, we'll now focus on transforming raw data into useful representations for decision-making.

## Learning Objectives

By the end of this lesson, you will be able to:

- Implement basic filtering and preprocessing algorithms for sensor data
- Extract meaningful features from raw sensor measurements
- Apply geometric transformations to sensor data
- Evaluate the quality of processed sensor data

## Sensor Data Preprocessing Pipeline

### Data Calibration
Before processing raw sensor data, we typically need to calibrate it to correct for systematic errors:

#### Camera Calibration
- Correcting for lens distortion
- Determining intrinsic parameters (focal length, principal point)
- Determining extrinsic parameters (position and orientation relative to robot frame)

#### Range Sensor Calibration
- Correcting for distance biases
- Accounting for sensor mounting position and orientation
- Adjusting for environmental factors (temperature, humidity)

### Data Synchronization
When working with multiple sensors, data must often be time-synchronized:

```python
def synchronize_sensor_data(sensor_data_list, time_tolerance=0.01):
    """
    Synchronize multiple sensor streams to similar time stamps
    """
    # Find the union of all time stamps within tolerance
    # Interpolate values as needed
    pass
```

## Feature Extraction from Sensor Data

### Visual Features
Detecting meaningful patterns in camera images:

#### Edge Detection
- Identifies boundaries between regions of different intensity
- Common algorithms: Canny, Sobel, Prewitt

#### Corner Detection
- Identifies points where edges intersect
- Common algorithms: Harris, Shi-Tomasi

#### Object Detection
- Identifies and locates specific objects in images
- Modern approaches use deep learning

### Range Features
Extracting meaningful information from range sensors:

#### Surface Normal Estimation
- Determines the orientation of surfaces in 3D space
- Useful for understanding graspable surfaces

#### Planar Segmentation
- Identifies flat surfaces like floors, walls, and tables
- Critical for navigation and mapping

#### Object Segmentation
- Distinguishes between different objects in the environment

## Geometric Transformations

### Coordinate Systems
Understanding how to transform data between different coordinate systems is crucial:

- **Sensor frame**: Coordinate system relative to the sensor
- **Body frame**: Coordinate system of the robot or device
- **World frame**: Global coordinate system for the environment

### Transformation Matrices
Using 4x4 transformation matrices to convert points between coordinate systems:

```
P_world = T_world_body * T_body_sensor * P_sensor
```

Where T represents the transformation matrix.

## Hands-On Activity: Implementing a Simple Object Detector

### Objective
Create a basic object detection system using range sensor data.

### Materials Needed
- Computer with Python environment
- NumPy for numerical operations
- Matplotlib for visualization

### Steps

1. Create a simulated 2D lidar scanner:
```python
import numpy as np
import matplotlib.pyplot as plt

def simulate_lidar_scan(center, radius, num_beams=360, max_range=10.0):
    """
    Simulates 2D lidar scan data of a circular object
    """
    angles = np.linspace(0, 2*np.pi, num_beams, endpoint=False)
    distances = []
    
    for angle in angles:
        # Calculate the distance to the circle at this angle
        # In real application, this would come from actual sensor
        distance = max_range - radius  # Simplified for simulation
        # Add some noise to simulate real sensor
        noise = np.random.normal(0, 0.05)
        distances.append(max(0.1, distance + noise))
    
    return angles, distances

# Simulate a scan of a circular object
center = (0, 0)
radius = 1.0
angles, distances = simulate_lidar_scan(center, radius)

# Convert to Cartesian coordinates
x_coords = distances * np.cos(angles)
y_coords = distances * np.sin(angles)

plt.figure(figsize=(8, 8))
plt.scatter(x_coords, y_coords, s=1)
plt.axis('equal')
plt.title('Simulated LIDAR Scan')
plt.xlabel('X (m)')
plt.ylabel('Y (m)')
plt.show()
```

2. Implement a simple clustering algorithm to identify objects:
```python
def cluster_lidar_points(angles, distances, max_cluster_dist=0.2):
    """
    Simple clustering algorithm to group nearby points into objects
    """
    # Convert to Cartesian coordinates
    x_coords = distances * np.cos(angles)
    y_coords = distances * np.sin(angles)
    
    points = list(zip(x_coords, y_coords))
    clusters = []
    visited = [False] * len(points)
    
    for i, point in enumerate(points):
        if visited[i]:
            continue
            
        cluster = [point]
        visited[i] = True
        
        # Find nearby points to add to cluster
        for j, other_point in enumerate(points[i+1:], i+1):
            if visited[j]:
                continue
                
            dist = np.sqrt((point[0] - other_point[0])**2 + 
                          (point[1] - other_point[1])**2)
            
            if dist < max_cluster_dist:
                cluster.append(other_point)
                visited[j] = True
        
        if len(cluster) > 1:  # Only consider clusters with multiple points
            clusters.append(cluster)
    
    return clusters

# Apply clustering to our scan
clusters = cluster_lidar_points(angles, distances)

# Visualize the results
plt.figure(figsize=(8, 8))
colors = plt.cm.Set1(np.linspace(0, 1, len(clusters)))
for i, cluster in enumerate(clusters):
    cluster_array = np.array(cluster)
    plt.scatter(cluster_array[:, 0], cluster_array[:, 1], 
               c=[colors[i]], label=f'Cluster {i+1}', s=20)

plt.axis('equal')
plt.title('LIDAR Scan with Clustered Objects')
plt.xlabel('X (m)')
plt.ylabel('Y (m)')
plt.legend()
plt.show()
```

3. Calculate object properties (e.g., centroids):
```python
def calculate_cluster_centroids(clusters):
    """
    Calculate centroids for each cluster
    """
    centroids = []
    for cluster in clusters:
        cluster_array = np.array(cluster)
        centroid_x = np.mean(cluster_array[:, 0])
        centroid_y = np.mean(cluster_array[:, 1])
        centroids.append((centroid_x, centroid_y))
    return centroids

# Calculate and visualize centroids
centroids = calculate_cluster_centroids(clusters)
centroid_array = np.array(centroids)

plt.figure(figsize=(8, 8))
for i, cluster in enumerate(clusters):
    cluster_array = np.array(cluster)
    plt.scatter(cluster_array[:, 0], cluster_array[:, 1], 
               c=[colors[i]], label=f'Cluster {i+1}', s=20)

plt.scatter(centroid_array[:, 0], centroid_array[:, 1], 
           c='red', marker='x', s=100, label='Centroids')
plt.axis('equal')
plt.title('LIDAR Objects with Centroids')
plt.xlabel('X (m)')
plt.ylabel('Y (m)')
plt.legend()
plt.show()

print(f"Detected {len(centroids)} objects at positions:")
for i, centroid in enumerate(centroids):
    print(f"  Object {i+1}: ({centroid[0]:.2f}, {centroid[1]:.2f})")
```

### Expected Outcome
You should see how raw range data can be processed to identify discrete objects in the environment, with each object represented by its centroid position.

## Quality Assessment of Processed Data

### Data Completeness
- Check for missing or invalid sensor readings
- Identify sensor blind spots or occluded regions

### Noise Assessment
- Calculate statistics on sensor noise
- Monitor for unusual or inconsistent measurements

### Accuracy Verification
- Compare processed results to ground truth when available
- Use cross-validation techniques with multiple sensors

## Hands-On Activity Extension: Performance Evaluation

### Objective
Evaluate the performance of your object detection algorithm.

### Steps
1. Create ground truth data for comparison
2. Compare your detected objects to the ground truth
3. Calculate metrics like precision, recall, and F1-score

```python
def evaluate_detection_performance(detected_objects, ground_truth_objects, tolerance=0.3):
    """
    Evaluate object detection performance by comparing to ground truth
    """
    # Simple matching: detected object matches ground truth if within tolerance
    true_positives = 0
    false_positives = 0
    
    for det_obj in detected_objects:
        matched = False
        for gt_obj in ground_truth_objects:
            dist = np.sqrt((det_obj[0] - gt_obj[0])**2 + (det_obj[1] - gt_obj[1])**2)
            if dist <= tolerance:
                true_positives += 1
                matched = True
                break
        
        if not matched:
            false_positives += 1
    
    false_negatives = len(ground_truth_objects) - true_positives
    
    precision = true_positives / (true_positives + false_positives) if (true_positives + false_positives) > 0 else 0
    recall = true_positives / (true_positives + false_negatives) if (true_positives + false_negatives) > 0 else 0
    f1 = 2 * (precision * recall) / (precision + recall) if (precision + recall) > 0 else 0
    
    return {
        'precision': precision,
        'recall': recall,
        'f1_score': f1,
        'true_positives': true_positives,
        'false_positives': false_positives,
        'false_negatives': false_negatives
    }

# Example evaluation (using the same circle as before)
ground_truth = [(0, 0)]  # Ground truth position of our circular object
detected = centroids  # Detected centroids from our algorithm

performance = evaluate_detection_performance(detected, ground_truth)
print(f"Performance Metrics:")
for key, value in performance.items():
    print(f"  {key}: {value:.3f}")
```

## Verification Steps

After completing the activities, verify your understanding:

1. Can you implement a simple filtering technique for sensor data?
2. Can you extract meaningful features from raw sensor measurements?
3. Can you transform data between different coordinate systems?
4. Can you evaluate the quality of your processed sensor data?
5. Can you implement a basic object detection algorithm?

## Key Takeaways

- Sensor data preprocessing is essential for effective Physical AI systems
- Feature extraction transforms raw data into meaningful representations
- Geometric transformations enable data integration from multiple sensors
- Quality assessment ensures processed data meets system requirements
- Performance evaluation helps refine and validate perception algorithms

## Next Steps

In the next lesson, we'll explore sensor fusion techniques that combine information from multiple sensors to create more robust and accurate perception systems.