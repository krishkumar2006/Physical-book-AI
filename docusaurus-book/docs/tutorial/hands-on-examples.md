---
title: Hands-On Examples and Resources
sidebar_position: 11
---

# Hands-On Examples and Resources

This section provides comprehensive hands-on examples and resources for implementing Physical AI concepts. Each example is designed to be reproducible, with downloadable code and detailed instructions for verification.

## Example Organization

Our hands-on examples are organized by complexity and concept:

### Beginner Examples
- Basic sensor simulation and data processing
- Simple perception algorithms
- Fundamental decision-making systems

### Intermediate Examples
- Multi-sensor fusion
- Complex perception pipelines
- Real-time decision systems

### Advanced Examples
- Complete Physical AI system implementations
- Integration with real hardware
- Performance optimization techniques

## Hands-On Activity: Complete Perception-Decision-Action System

### Objective
Implement a complete Physical AI system that demonstrates the perception-decision-action loop.

### Materials Needed
- Computer with Python 3.8+ installed
- Access to common Python libraries (NumPy, Matplotlib)
- Simulator or access to physical robot (optional)

### Prerequisites
- Completion of Chapter 1: Introduction to Physical AI
- Understanding of sensor data processing (Chapter 2)

### Implementation Guide

1. **System Setup**
Create a basic Physical AI system simulation:

```python
import numpy as np
import matplotlib.pyplot as plt
from typing import Tuple, List

class SimplePhysicalAISystem:
    def __init__(self):
        self.position = np.array([0.0, 0.0])  # Robot position [x, y]
        self.velocity = np.array([0.1, 0.0])  # Robot velocity [vx, vy]
        self.obstacles = [
            np.array([2.0, 0.0]),  # Obstacle at [x, y]
            np.array([3.5, 1.0]),
            np.array([1.5, -1.0])
        ]
        self.destination = np.array([5.0, 0.0])  # Target position
        self.path_history = [self.position.copy()]
    
    def perceive_environment(self) -> Tuple[np.ndarray, np.ndarray, np.ndarray]:
        """
        Perception phase: sense obstacles and destination
        Returns: (obstacles, destination, current_position)
        """
        # In a real system, this would read from actual sensors
        # Here we return the ground truth as sensed data
        return np.array(self.obstacles), self.destination, self.position
    
    def decide_next_action(self, obstacles: np.ndarray, destination: np.ndarray, 
                          position: np.ndarray) -> np.ndarray:
        """
        Decision phase: determine appropriate velocity vector
        Implements a simple obstacle avoidance algorithm
        """
        # Calculate desired direction toward destination
        direction_to_goal = destination - position
        distance_to_goal = np.linalg.norm(direction_to_goal)
        if distance_to_goal > 0:
            desired_velocity = 0.5 * direction_to_goal / distance_to_goal
        else:
            desired_velocity = np.array([0.0, 0.0])
        
        # Simple obstacle avoidance
        avoidance_force = np.array([0.0, 0.0])
        for obstacle in obstacles:
            to_obstacle = obstacle - position
            distance = np.linalg.norm(to_obstacle)
            
            # If close to obstacle, apply avoidance force
            if 0.1 < distance < 1.0:  # Within influence radius
                # Force away from obstacle (inverse square law)
                repulsion = to_obstacle / (distance * distance)
                avoidance_force += -0.1 * repulsion / (distance * distance)
        
        # Combine goal-seeking and obstacle-avoiding forces
        final_velocity = desired_velocity + avoidance_force
        
        # Limit maximum speed
        speed = np.linalg.norm(final_velocity)
        if speed > 0.5:
            final_velocity = 0.5 * final_velocity / speed
        
        return final_velocity
    
    def take_action(self, velocity: np.ndarray):
        """
        Action phase: update robot state based on computed velocity
        """
        self.velocity = velocity
        self.position += self.velocity * 0.1  # dt = 0.1 seconds
        self.path_history.append(self.position.copy())
    
    def run_simulation(self, max_steps=500):
        """
        Run the complete perception-decision-action loop
        """
        for step in range(max_steps):
            # Perception
            obstacles, destination, position = self.perceive_environment()
            
            # Decision
            velocity = self.decide_next_action(obstacles, destination, position)
            
            # Action
            self.take_action(velocity)
            
            # Check if we reached the destination
            distance_to_goal = np.linalg.norm(destination - position)
            if distance_to_goal < 0.2:  # Close enough
                print(f"Destination reached in {step} steps!")
                break
        
        return self.path_history

# Create and run the system
system = SimplePhysicalAISystem()
path = system.run_simulation()

# Visualize the results
path_array = np.array(path)
plt.figure(figsize=(10, 6))

# Plot the path
plt.plot(path_array[:, 0], path_array[:, 1], 'b-', linewidth=2, label='Robot Path')

# Plot obstacles
obstacles_array = np.array(system.obstacles)
plt.scatter(obstacles_array[:, 0], obstacles_array[:, 1], c='red', s=100, label='Obstacles')

# Plot destination
plt.scatter(system.destination[0], system.destination[1], c='green', s=100, marker='*', label='Destination')

# Plot start
plt.scatter(path_array[0, 0], path_array[0, 1], c='blue', s=100, marker='o', label='Start')

plt.axis('equal')
plt.grid(True)
plt.title('Physical AI System Simulation: Perception-Decision-Action Loop')
plt.xlabel('X Position (m)')
plt.ylabel('Y Position (m)')
plt.legend()
plt.show()
```

2. **Run the simulation** and observe how the system navigates around obstacles to reach its destination.

3. **Modify the parameters** to understand how they affect system behavior:
   - Change obstacle positions
   - Adjust destination location
   - Modify sensor range (influence radius)
   - Change velocity limits

4. **Extend the system** with additional features:
   - Add multiple robots
   - Implement different decision strategies
   - Add more complex obstacle shapes

### Expected Outcome
You should see a visualization showing the robot successfully navigating around obstacles to reach its destination. The path should demonstrate the interplay between goal-seeking and obstacle-avoidance behaviors.

### Solution with Expandable Section
<details>
<summary>Solution code with additional features (click to expand)</summary>

```python
import numpy as np
import matplotlib.pyplot as plt
from typing import Tuple, List

class AdvancedPhysicalAISystem:
    def __init__(self):
        self.position = np.array([0.0, 0.0])
        self.velocity = np.array([0.0, 0.0])
        self.obstacles = [
            np.array([2.0, 0.0]),
            np.array([3.5, 1.0]),
            np.array([1.5, -1.0]),
            np.array([4.0, -0.5])
        ]
        self.destination = np.array([5.0, 0.0])
        self.path_history = [self.position.copy()]
        self.trail_color = plt.cm.plasma(np.linspace(0, 1, 100))  # Color gradient for trail
    
    def perceive_environment(self, sensor_range=2.0) -> Tuple[np.ndarray, np.ndarray, np.ndarray, np.ndarray]:
        """
        Perception phase with limited sensor range
        """
        # Only detect obstacles within sensor range
        position = self.position
        relevant_obstacles = []
        
        for obstacle in self.obstacles:
            distance = np.linalg.norm(obstacle - position)
            if distance <= sensor_range:
                relevant_obstacles.append(obstacle)
        
        relevant_obstacles = np.array(relevant_obstacles) if relevant_obstacles else np.array([]).reshape(0, 2)
        return relevant_obstacles, self.destination, self.position, np.array(self.obstacles)
    
    def decide_next_action(self, obstacles: np.ndarray, destination: np.ndarray, 
                          position: np.ndarray) -> np.ndarray:
        """
        Decision phase with more sophisticated obstacle avoidance
        """
        # Calculate desired direction toward destination
        direction_to_goal = destination - position
        distance_to_goal = np.linalg.norm(direction_to_goal)
        
        if distance_to_goal > 0:
            desired_velocity = 0.3 * direction_to_goal / distance_to_goal
        else:
            desired_velocity = np.array([0.0, 0.0])
        
        # More sophisticated obstacle avoidance using potential fields
        avoidance_force = np.array([0.0, 0.0])
        
        for obstacle in obstacles:
            to_obstacle = obstacle - position
            distance = np.linalg.norm(to_obstacle)
            
            if 0.05 < distance < 1.0:  # Within influence radius
                # Normalize direction away from obstacle
                direction = to_obstacle / distance
                # Stronger repulsion when closer (inverse square law)
                magnitude = 0.5 / (distance * distance)
                avoidance_force += magnitude * direction
        
        # Combine behaviors
        final_velocity = desired_velocity + avoidance_force
        
        # Limit maximum speed
        speed = np.linalg.norm(final_velocity)
        if speed > 0.5:
            final_velocity = 0.5 * final_velocity / speed
        
        # Ensure minimum forward progress toward goal
        goal_direction = direction_to_goal / distance_to_goal if distance_to_goal > 0 else np.array([0.0, 0.0])
        if np.dot(final_velocity, goal_direction) < 0.1 and distance_to_goal > 0.5:
            # If current velocity is not sufficiently toward goal, add some forward component
            final_velocity = 0.7 * final_velocity + 0.3 * 0.3 * goal_direction
        
        return final_velocity
    
    def take_action(self, velocity: np.ndarray):
        """
        Action phase with state updates
        """
        self.velocity = velocity
        self.position += self.velocity * 0.1  # dt = 0.1 seconds
        self.path_history.append(self.position.copy())
    
    def run_simulation(self, max_steps=800):
        """
        Run simulation with detailed logging
        """
        for step in range(max_steps):
            obstacles, destination, position, all_obstacles = self.perceive_environment()
            velocity = self.decide_next_action(obstacles, destination, position)
            self.take_action(velocity)
            
            # Check if we reached the destination
            distance_to_goal = np.linalg.norm(destination - position)
            if distance_to_goal < 0.2:  # Close enough
                print(f"Destination reached in {step} steps!")
                break
        
        return self.path_history

# Create and run the advanced system
system = AdvancedPhysicalAISystem()
path = system.run_simulation()

# Create detailed visualization
path_array = np.array(path)

fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(16, 6))

# Left plot: Complete path visualization
ax1.plot(path_array[:, 0], path_array[:, 1], 'b-', linewidth=2, label='Robot Path', alpha=0.7)
ax1.scatter(path_array[::20, 0], path_array[::20, 1], c='blue', s=10, label='Path Points', alpha=0.5)  # Every 20th point

# Plot obstacles
obstacles_array = np.array(system.obstacles)
ax1.scatter(obstacles_array[:, 0], obstacles_array[:, 1], c='red', s=100, label='Obstacles', edgecolors='black')

# Plot destination and start
ax1.scatter(system.destination[0], system.destination[1], c='green', s=150, marker='*', label='Destination', edgecolors='black')
ax1.scatter(path_array[0, 0], path_array[0, 1], c='blue', s=150, marker='o', label='Start', edgecolors='black')

ax1.axis('equal')
ax1.grid(True, alpha=0.3)
ax1.set_title('Advanced Physical AI System: Complex Navigation')
ax1.set_xlabel('X Position (m)')
ax1.set_ylabel('Y Position (m)')
ax1.legend()

# Right plot: Path with speed visualization
speeds = [np.linalg.norm(vel) for vel in system.path_history[1:]]
speeds = [0] + speeds  # Add initial speed of 0

scatter = ax2.scatter(path_array[:, 0], path_array[:, 1], c=speeds, cmap='viridis', s=20, alpha=0.7)
ax2.scatter(obstacles_array[:, 0], obstacles_array[:, 1], c='red', s=100, label='Obstacles', edgecolors='black')
ax2.scatter(system.destination[0], system.destination[1], c='green', s=150, marker='*', label='Destination', edgecolors='black')
ax2.scatter(path_array[0, 0], path_array[0, 1], c='blue', s=150, marker='o', label='Start', edgecolors='black')

ax2.axis('equal')
ax2.grid(True, alpha=0.3)
ax2.set_title('Robot Path with Speed Visualization')
ax2.set_xlabel('X Position (m)')
ax2.set_ylabel('Y Position (m)')
ax2.legend()

# Add colorbar for speed
plt.colorbar(scatter, ax=ax2, label='Robot Speed (m/s)')

plt.tight_layout()
plt.show()

# Print statistics
print(f"Total path length: {np.sum([np.linalg.norm(path_array[i] - path_array[i-1]) for i in range(1, len(path_array))]):.2f} meters")
print(f"Final distance from destination: {np.linalg.norm(system.destination - path_array[-1]):.2f} meters")
print(f"Simulation completed in {len(path_array)} steps")
```

</details>

## Downloadable Resources

For each hands-on example in this book, we provide downloadable resources:

### Code Archives
- Complete, ready-to-run implementations
- Jupyter notebooks for interactive exploration
- Sample data sets for testing

### Additional Materials
- Solution guides with multiple implementation approaches
- Performance benchmarks
- Hardware setup instructions (when applicable)

## Verification Steps

After completing the hands-on activities:

1. Run the provided verification code to check your implementation
2. Compare your results with expected outcomes
3. Experiment with different parameters to understand system behavior
4. Document any variations in behavior under different conditions

## Research and Extension

These examples are designed to be easily extendable for research purposes:

- Modify parameters to test different scenarios
- Add new sensor modalities
- Implement alternative decision-making algorithms
- Integrate with real hardware platforms

## Community Resources

Join our community to share your implementations and learn from others:

- GitHub repository with example code
- Discussion forums for troubleshooting
- Regular webinars with advanced examples

## Next Steps

After completing these hands-on examples:

1. Experiment with the examples to deepen your understanding
2. Apply the techniques to your own Physical AI challenges
3. Contribute your own examples and extensions to the community
4. Explore the advanced topics in later chapters