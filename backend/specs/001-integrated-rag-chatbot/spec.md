# Feature Specification: Integrated RAG Chatbot for Published Book

**Feature Branch**: `001-integrated-rag-chatbot`
**Created**: 2025-12-17
**Status**: Draft
**Input**: User description: "Project: Integrated RAG Chatbot Embedded in a Published Book Target audience: - Readers of the published book - Academic and professional users Focus: - Retrieval-augmented question answering over book content - Selected-text-only question answering mode - Professional, grounded responses using Cohere (no OpenAI) Credentials: Database connection details, API keys, and other sensitive information are stored in environment variables and not included in this specification. Success criteria: - Answers generated strictly from retrieved book chunks or user-selected text - Clear refusal when required information is not present - Zero hallucinations or external knowledge usage - Distinct enforcement of full-book vs selected-text mode - Suitable for embedding in a published book interface Constraints: - No OpenAI APIs or SDKs - No internet or external data sources - Optimized for Qdrant Cloud Free Tier - FastAPI-based backend - Cohere used for embeddings and generation Not building: - General-purpose chatbot - Web search or browsing - Model training or fine-tuning - Ethical or policy analysis - Analytics, billing, or monetization features"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Query Book Content with RAG (Priority: P1)

Reader seeks specific information from the book using natural language questions. The system retrieves relevant passages and generates professional, accurate answers based on the book content only.

**Why this priority**: This is the core functionality that provides the main value to readers - the ability to quickly find answers within the book's content.

**Independent Test**: Reader can ask a question about the book content and receive an accurate response derived solely from the book without accessing external sources.

**Acceptance Scenarios**:

1. **Given** a query about book content, **When** user asks a question using full-book RAG mode, **Then** system returns accurate answer based on retrieved book passages with appropriate citations.
2. **Given** a query about book content, **When** user asks a question and no relevant passages exist, **Then** system responds with clear refusal message indicating insufficient information.
3. **Given** a valid book content query, **When** user asks a question, **Then** system responds within 5 seconds with professional, grounded response.

---

### User Story 2 - Query Selected Text Only (Priority: P2)

Reader selects specific text within the book and asks questions about only that selected text. The system must answer based solely on the selected text without using vector retrieval.

**Why this priority**: Provides an alternative mode where users can limit the context to specific sections, which is important for focused inquiries.

**Independent Test**: User can select text and ask questions that are answered strictly from the selected text, with no information from elsewhere in the book.

**Acceptance Scenarios**:

1. **Given** user has selected text, **When** user asks a question in selected-text-only mode, **Then** system answers only from the selected text without vector retrieval.
2. **Given** user has selected text that doesn't contain answer, **When** user asks a question in selected-text-only mode, **Then** system responds with clear refusal message.
3. **Given** user is in selected-text-only mode, **When** user asks a question, **Then** system does not access any other book content or external sources.

---

### User Story 3 - Switch Between Questioning Modes (Priority: P3)

Reader needs to switch between full-book RAG mode and selected-text-only mode depending on the type of question being asked.

**Why this priority**: Flexibility between modes enhances user experience by allowing context-appropriate querying.

**Independent Test**: User can seamlessly switch between the two modes and the system clearly enforces the selected mode's constraints.

**Acceptance Scenarios**:

1. **Given** user is in full-book RAG mode, **When** user switches to selected-text-only mode, **Then** system enforces selected text constraints.
2. **Given** user is in selected-text-only mode, **When** user switches to full-book RAG mode, **Then** system enables vector retrieval functionality.

---

### Edge Cases

- What happens when user asks a question that requires external knowledge beyond the book content?
- How does system handle very long or very short selected text?
- How does system handle ambiguous questions that could be interpreted multiple ways?

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST retrieve relevant book passages using similarity search in full-book RAG mode
- **FR-002**: System MUST answer questions based only on user-selected text in selected-text-only mode
- **FR-003**: Users MUST be able to clearly distinguish between the two question answering modes
- **FR-004**: System MUST generate responses without accessing external APIs that provide general knowledge
- **FR-005**: System MUST cite relevant book sections (chapter, section, page) when generating answers
- **FR-006**: System MUST refuse to answer if required information is not present in the allowed context
- **FR-007**: System MUST NOT generate content that is not grounded in the provided book content or selected text
- **FR-008**: System MUST store conversation history for reference
- **FR-009**: System MUST handle queries in a professional, academic-appropriate tone
- **FR-010**: System MUST enforce strict knowledge boundaries preventing external information usage

### Key Entities

- **Question**: User's natural language query about book content, with metadata about mode (full-book RAG vs selected-text-only)
- **RetrievedPassage**: Book content retrieved via similarity search that is relevant to the question
- **SelectedText**: User-specified text that should be the sole context for answering
- **Response**: AI-generated answer that is grounded in retrieved passages or selected text only
- **Citation**: Reference to the specific book location (chapter, section, page) from which information was drawn
- **Conversation**: Sequence of user questions and system responses, stored with timestamps

### Assumptions

- The book content will be pre-processed and stored in a format suitable for similarity search
- Users will have the ability to select text from the book interface
- The system will have access to citation information (chapters, sections, page numbers)

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: 100% of responses generated are based solely on book content or selected text without hallucinations
- **SC-002**: System answers 95% of valid book-content questions within 5 seconds
- **SC-003**: Users can successfully switch between full-book RAG mode and selected-text-only mode with 98% accuracy
- **SC-004**: System correctly refuses to answer when required information is not in the allowed context with 100% accuracy
- **SC-005**: 90% of users find the responses professional and suitable for academic/professional use
- **SC-006**: Readers find answers to their questions 80% of the time when the information exists in the book