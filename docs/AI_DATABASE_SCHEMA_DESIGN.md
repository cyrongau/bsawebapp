AI DATABASE SCHEMA DESIGN
Best Academy – AI Infrastructure Layer (PostgreSQL)
1. Design Objectives (Keep These in Mind)

This schema MUST:

Track every AI interaction
Support multiple models (OpenRouter)
Allow admin-level control
Enable cost tracking
Support context-aware AI
Be extensible for future AI features
2. Core Tables Overview

You will implement these tables:

ai_models
ai_configurations
ai_prompts
ai_requests
ai_responses
ai_usage_logs
ai_feature_flags
ai_conversations (for chat systems)
3. Table Definitions
3.1 AI Models (Dynamic Model Registry)

CREATE TABLE ai_models (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(100) NOT NULL,              -- e.g. "GPT-4o"
    provider VARCHAR(100) NOT NULL,          -- e.g. "openai", "anthropic"
    model_key VARCHAR(150) UNIQUE NOT NULL,  -- e.g. "openai/gpt-4o"
    max_tokens INT,
    cost_per_1k_tokens DECIMAL(10,6),
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT NOW()
);

Purpose:
Enables switching models without code changes
Supports OpenRouter flexibility

3.2 AI Configurations (Global + Override Settings)

CREATE TABLE ai_configurations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    default_model_id UUID REFERENCES ai_models(id),
    fallback_model_id UUID REFERENCES ai_models(id),
    temperature DECIMAL(3,2) DEFAULT 0.7,
    max_tokens INT DEFAULT 1000,
    timeout_ms INT DEFAULT 30000,
    updated_at TIMESTAMP DEFAULT NOW()
);

Purpose:
Central control for AI behavior
Admin-editable


3.3 AI Feature Flags (Module Control)

CREATE TABLE ai_feature_flags (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    feature_name VARCHAR(100) UNIQUE NOT NULL,  -- e.g. "LMS_ASSISTANT"
    is_enabled BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT NOW()
);

Example Features:
LMS_ASSISTANT
ADMIN_REPORTING
CHAT_SUPPORT
CONTENT_GENERATION


3.4 AI Prompts (Reusable Templates)

CREATE TABLE ai_prompts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(150) NOT NULL,
    description TEXT,
    prompt_template TEXT NOT NULL,
    module VARCHAR(100), -- LMS, SMS, SUPPORT
    created_at TIMESTAMP DEFAULT NOW()
);

Example Template:
"You are an academic assistant. Explain the following concept clearly: {{topic}}"

3.5 AI Requests (Input Tracking)

CREATE TABLE ai_requests (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID,
    prompt_id UUID REFERENCES ai_prompts(id),
    model_id UUID REFERENCES ai_models(id),
    input_text TEXT NOT NULL,
    context JSONB,
    temperature DECIMAL(3,2),
    max_tokens INT,
    status VARCHAR(50) DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT NOW()
);

Status Values:
pending
completed
failed

3.6 AI Responses (Output Storage)

CREATE TABLE ai_responses (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    request_id UUID REFERENCES ai_requests(id) ON DELETE CASCADE,
    response_text TEXT,
    tokens_used INT,
    response_time_ms INT,
    created_at TIMESTAMP DEFAULT NOW()
);

3.7 AI Usage Logs (Cost + Monitoring)

CREATE TABLE ai_usage_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    request_id UUID REFERENCES ai_requests(id),
    model_id UUID REFERENCES ai_models(id),
    tokens_input INT,
    tokens_output INT,
    total_tokens INT,
    estimated_cost DECIMAL(10,6),
    created_at TIMESTAMP DEFAULT NOW()
);

3.8 AI Conversations (Chat System)
CREATE TABLE ai_conversations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID,
    title VARCHAR(255),
    created_at TIMESTAMP DEFAULT NOW()
);
3.9 AI Messages (Chat History)
CREATE TABLE ai_messages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    conversation_id UUID REFERENCES ai_conversations(id) ON DELETE CASCADE,
    role VARCHAR(50), -- user | assistant | system
    content TEXT,
    created_at TIMESTAMP DEFAULT NOW()
);
4. Relationships Overview
ai_models → used by ai_requests
ai_requests → has one ai_responses
ai_requests → linked to ai_usage_logs
ai_prompts → reusable templates
ai_conversations → contains ai_messages
5. Indexing Strategy (Important for Scale)
CREATE INDEX idx_ai_requests_user_id ON ai_requests(user_id);
CREATE INDEX idx_ai_requests_created_at ON ai_requests(created_at);
CREATE INDEX idx_ai_usage_model_id ON ai_usage_logs(model_id);
CREATE INDEX idx_ai_messages_conversation_id ON ai_messages(conversation_id);
6. JSONB Context Design (Critical)

The context field in ai_requests allows flexibility.

Example:
{
  "role": "student",
  "course": "Physics",
  "topic": "Newton's Laws",
  "performance": "B+"
}
Why this matters:
Avoids schema rigidity
Enables smarter AI responses
7. Data Flow Example
User submits request
Record stored in ai_requests
AI processed via OpenRouter
Response stored in ai_responses
Usage tracked in ai_usage_logs
8. Scaling Considerations
Archive old logs periodically
Use Redis for caching frequent queries
Queue heavy AI jobs (BullMQ)
9. Security Considerations
Never store sensitive raw data unnecessarily
Mask personal data in logs if needed
Restrict admin access to logs
10. Hard Truth (Important)

If you skip:

Logging → you lose control
Cost tracking → you lose money
Model abstraction → you lose flexibility

This schema is what keeps your AI system manageable at scale.