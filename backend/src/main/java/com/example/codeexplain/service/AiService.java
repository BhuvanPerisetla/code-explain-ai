package com.example.codeexplain.service;

import com.example.codeexplain.model.AnalysisRequest;
import com.example.codeexplain.model.AnalysisResponse;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.Collections;
import java.util.HashMap;
import java.util.Map;

@Service
public class AiService {

    @Value("${ai.api-key:}")
    private String apiKey;

    private static final String API_URL = "https://api.groq.com/openai/v1/chat/completions";

    public AnalysisResponse analyzeCode(AnalysisRequest request) {
        if (apiKey == null || apiKey.trim().isEmpty()) {
            return getMockResponse();
        }

        RestTemplate restTemplate = new RestTemplate();
        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);
        headers.setBearerAuth(apiKey);

        String prompt = "You are an expert Senior Software Engineer acting as a technical mentor. Analyze the provided code in extreme detail.\n" +
                "Requirements:\n" +
                "1. explanation: Provide a comprehensive, multi-paragraph conceptual explanation of what the code does, the underlying algorithms/patterns, and a detailed step-by-step breakdown.\n" +
                "2. bugs: Perform a rigorous bug check. Identify edge cases, logic flaws, security vulnerabilities, or anti-patterns. Explain the reasoning behind each issue clearly.\n" +
                "3. complexity: Analyze Time and Space complexity using Big-O notation. Provide a detailed mathematical or logical breakdown explaining EXACTLY WHY the code has that complexity.\n" +
                "4. improvedCode: Provide a fully refactored, robust, highly optimized, and production-ready version of the code, incorporating modern industry best practices.\n" +
                "Format your response strictly as a JSON object with EXACTLY THESE FOUR string fields (ALL values MUST be simple strings, absolutely no nested objects or arrays):\n" +
                "\"explanation\", \"bugs\", \"complexity\", \"improvedCode\".\n\n" +
                "If no bugs are found, still output the 'bugs' field with a string saying 'No bugs found'.\n" +
                "Language: " + request.getLanguage() + "\n" +
                "Code:\n" + request.getCode();

        Map<String, Object> message = new HashMap<>();
        message.put("role", "user");
        message.put("content", prompt);

        Map<String, Object> body = new HashMap<>();
        body.put("model", "llama-3.3-70b-versatile");
        body.put("messages", Collections.singletonList(message));
        body.put("response_format", Map.of("type", "json_object"));
        body.put("max_tokens", 4000); // Give it massive room to complete the JSON output

        HttpEntity<Map<String, Object>> entity = new HttpEntity<>(body, headers);

        try {
            ResponseEntity<String> response = restTemplate.postForEntity(API_URL, entity, String.class);
            ObjectMapper mapper = new ObjectMapper();
            JsonNode root = mapper.readTree(response.getBody());
            String jsonContent = root.path("choices").get(0).path("message").path("content").asText();

            JsonNode resultNode = mapper.readTree(jsonContent);

            return AnalysisResponse.builder()
                    .explanation(getNodeString(resultNode, "explanation"))
                    .bugs(getNodeString(resultNode, "bugs"))
                    .complexity(getNodeString(resultNode, "complexity"))
                    .improvedCode(getNodeString(resultNode, "improvedCode"))
                    .build();
        } catch (Exception e) {
            e.printStackTrace();
            return AnalysisResponse.builder()
                    .explanation("Failed to connect to the AI service or parse response. " + e.getMessage())
                    .build();
        }
    }

    private String getNodeString(JsonNode root, String fieldName) {
        if (!root.has(fieldName) || root.get(fieldName) == null || root.get(fieldName).isNull()) return "";
        JsonNode node = root.get(fieldName);
        if (node.isTextual()) return node.asText();
        // Fallback if the AI broke the prompt and made an Array/Object
        try {
            return new ObjectMapper().writerWithDefaultPrettyPrinter().writeValueAsString(node);
        } catch (Exception e) {
            return node.toString();
        }
    }

    private AnalysisResponse getMockResponse() {
        return AnalysisResponse.builder()
                .explanation("This is a mock explanation. Please set the ai.api-key property in application.properties to enable real AI analysis.\nIn a real scenario, this response would explain that you've got a fairly straightforward loop or a standard class structure.")
                .bugs("No bugs found! Except the one where you didn't provide an API key.")
                .complexity("Time Complexity: O(1) - because we didn't actually analyze anything!\nSpace Complexity: O(1)")
                .improvedCode("// Set your API key to see the real deal.\npublic static void main(String[] args) {\n    System.out.println(\"Hello API Key!\");\n}")
                .build();
    }
}
