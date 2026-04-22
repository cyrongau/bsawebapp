# **AI INTEGRATION PROTOCOL**

## **Best Academy Digital Platform (LMS + SMS + Support Intelligence Layer)**

---

## **1. Objective**

This document defines the **strict architecture, implementation rules, and operational boundaries** for integrating Artificial Intelligence into the Best Academy platform.

AI is NOT an add-on.

It is a **core system layer** designed to enhance:

* Learning (LMS)
* Administration (SMS)
* Decision-making (Analytics)
* User support (Students, Parents, Staff)

---

## **2. Core Philosophy (Non-Negotiable)**

AI must be:

* **Assistive, not authoritative**
* **Configurable, not hardcoded**
* **Auditable, not opaque**
* **Efficient, not wasteful**

---

## **3. AI System Architecture**

### **3.1 High-Level Flow**

```id="ai-flow"
Client (Web/Mobile)
        ↓
NestJS Backend (AI Module)
        ↓
AI Service Layer
        ↓
OpenRouter API
        ↓
Selected LLM (GPT, Claude, etc.)
```

---

## **4. Technology Stack (AI Layer)**

### **Core Components**

* **AI Gateway:** OpenRouter API
* **Backend Integration:** NestJS (AI Module)
* **Queue System (Recommended):** BullMQ (Redis-based)
* **Caching:** Redis
* **Storage (optional):** PostgreSQL (AI logs, prompts, outputs)

---

## **5. OpenRouter Integration (Mandatory Design)**

### **5.1 Purpose**

OpenRouter enables:

* Access to multiple LLM providers
* Flexibility in cost, performance, and capability
* Model switching without code rewrites

---

### **5.2 Backend Configuration**

Create a dedicated module:

```bash id="ai-module"
/apps/api/src/modules/ai
```

---

### **5.3 Environment Variables**

```env id="ai-env"
OPENROUTER_API_KEY=your_api_key
DEFAULT_AI_MODEL=openai/gpt-4o
AI_TIMEOUT=30000
```

---

### **5.4 Dynamic Model Selection (Critical Feature)**

You MUST implement:

* Admin-configurable model selection
* Stored in database or config service

#### Example:

```ts id="model-config"
{
  "defaultModel": "openai/gpt-4o",
  "fallbackModel": "anthropic/claude-3",
  "temperature": 0.7,
  "maxTokens": 1000
}
```

---

### **5.5 Admin Control Panel Requirements**

Admin MUST be able to:

* Select active AI model
* Adjust:

  * Temperature
  * Max tokens
  * Timeout
* Enable/disable AI features per module
* Monitor usage

---

## **6. AI Service Layer Design**

### **6.1 Core Service Responsibilities**

* Prompt construction
* Model selection
* API communication
* Response validation
* Error handling
* Logging

---

### **6.2 Standard Service Interface**

```ts id="ai-service"
generateResponse({
  prompt: string,
  context?: object,
  model?: string,
  temperature?: number,
}): Promise<string>
```

---

### **6.3 Prompt Engineering Rules**

* Always include context
* Avoid vague prompts
* Use structured instructions

---

## **7. LMS AI Features**

---

### **7.1 Student Learning Assistant**

* Explain concepts
* Summarize lessons
* Generate practice questions
* Provide step-by-step guidance

---

### **7.2 Assignment Assistance**

* Generate assignment drafts
* Provide hints (NOT full answers by default)
* Auto-grade objective questions

---

### **7.3 Content Generation (Faculty)**

* Lesson notes
* Quiz generation
* Curriculum structuring

---

## **8. SMS (Admin System) AI Features**

---

### **8.1 Administrative Automation**

* Report generation (financial, academic)
* Data summaries
* Insight extraction

---

### **8.2 Analytics & Predictions**

* Identify at-risk students
* Attendance trends
* Performance forecasting

---

### **8.3 Communication Automation**

* Draft announcements
* Generate emails/SMS
* Parent updates

---

## **9. AI in Support Services**

---

### **9.1 AI Chat Assistant**

Available for:

* Students
* Parents
* Staff

---

### **Capabilities**

* Answer FAQs
* Guide navigation
* Provide system help
* Escalate to human support when needed

---

### **9.2 Chat Architecture**

```id="chat-flow"
User → Chat UI → NestJS → AI Service → OpenRouter → Response
```

---

### **9.3 Escalation Rule**

If AI confidence is low:

* Suggest human support
* Log interaction

---

## **10. Data Handling & Context Injection**

AI responses MUST include:

* User role (student, admin, etc.)
* Relevant data (courses, performance)
* System context

---

### Example Context:

```json id="context-example"
{
  "role": "student",
  "course": "Mathematics",
  "performance": "B+",
  "attendance": "92%"
}
```

---

## **11. Logging & Monitoring (Mandatory)**

Store:

* Prompt
* Response
* Model used
* Timestamp
* User ID (if applicable)

---

### Purpose:

* Debugging
* Auditing
* Cost tracking

---

## **12. Performance Optimization**

* Cache frequent responses (Redis)
* Use async queues for heavy tasks
* Set strict timeouts

---

## **13. Security & Safety Rules**

* NEVER expose API keys to frontend
* Sanitize inputs
* Filter harmful outputs
* Implement rate limiting

---

## **14. Cost Control Mechanisms**

You MUST:

* Limit token usage
* Use cheaper models where possible
* Cache repeated queries
* Monitor usage per module

---

## **15. What You Must NOT Do**

* ❌ Hardcode AI models
* ❌ Call OpenRouter directly from frontend
* ❌ Skip logging
* ❌ Allow unrestricted prompt inputs
* ❌ Use AI without context

---

## **16. Implementation Phases**

---

### **Phase 1 (Foundation)**

* AI module setup
* OpenRouter integration
* Admin model control panel

---

### **Phase 2 (Core Features)**

* LMS assistant
* Admin reporting AI
* Content generation tools

---

### **Phase 3 (Advanced)**

* Predictive analytics
* AI chat assistant
* Automation workflows

---

## **17. Final Directive**

AI is a **force multiplier**—but only if controlled.

You are building:

* A configurable AI system
* A scalable intelligence layer
* A controllable decision-support engine

---

## **Bottom Line**

Do not treat AI as a feature.

Treat it as an **infrastructure layer** that enhances every module—without compromising control, cost, or clarity.
