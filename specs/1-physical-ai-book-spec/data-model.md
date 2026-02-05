# Data Model for Physical AI Book

## Content Structure

### Chapter
- **name**: string - The title of the chapter (e.g., "Introduction to Physical AI", "Perception Systems")
- **description**: string - A brief overview of the chapter's content and learning objectives
- **lessons**: array of Lesson entities - The lessons contained within this chapter
- **prerequisites**: array of strings - Knowledge or chapters the user should complete before this chapter
- **duration**: number - Estimated time to complete the chapter in minutes

### Lesson
- **title**: string - The specific lesson title (e.g., "Understanding Sensors", "Data Processing Techniques")
- **content**: string (MDX format) - The main content of the lesson with text, code, and examples
- **objectives**: array of strings - Specific learning objectives for this lesson
- **handsOnActivity**: HandsOnActivity entity - The practical exercise for this lesson
- **duration**: number - Estimated time to complete the lesson in minutes
- **difficulty**: enum ('beginner', 'intermediate', 'advanced') - The difficulty level of the content

### HandsOnActivity
- **title**: string - Title of the practical exercise
- **description**: string - Detailed explanation of what the user will accomplish
- **steps**: array of strings - Step-by-step instructions for the activity
- **requiredMaterials**: array of strings - Hardware, software, or other resources needed
- **expectedOutcome**: string - What the user should expect to see or achieve
- **solution**: string (MDX format) - The complete solution or reference implementation
- **verificationSteps**: array of strings - Steps the user can take to verify their work

### ContentGuideline
- **rule**: string - The specific guideline or requirement (e.g., "All code examples must be runnable")
- **reason**: string - Why this guideline exists
- **examples**: array of strings - Positive examples of following the guideline
- **antiExamples**: array of strings - Negative examples to avoid

## Navigation Structure

### NavigationItem
- **label**: string - The text shown in navigation
- **type**: enum ('category', 'doc', 'link') - The type of navigation item
- **items**: array of NavigationItem - Children items if this is a category
- **docId**: string - Reference to the corresponding document if type is 'doc'

## User Interaction Data

### ProgressTracking
- **userId**: string - Identifier for the user (anonymous ID for non-registered users)
- **chapterId**: string - Identifier for the chapter
- **lessonId**: string - Identifier for the lesson
- **completed**: boolean - Whether the lesson has been marked as completed
- **timeSpent**: number - Time spent on the lesson in seconds
- **lastAccessed**: date - When the user last accessed this content

### Feedback
- **userId**: string - Identifier for the user
- **contentId**: string - Identifier for the specific content (chapter or lesson)
- **rating**: number (1-5) - User's rating of the content
- **comments**: string - Optional user comments
- **timestamp**: date - When the feedback was submitted