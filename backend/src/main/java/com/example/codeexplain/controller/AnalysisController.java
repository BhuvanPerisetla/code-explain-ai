package com.example.codeexplain.controller;

import com.example.codeexplain.model.AnalysisRequest;
import com.example.codeexplain.model.AnalysisResponse;
import com.example.codeexplain.service.AiService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/analysis")
public class AnalysisController {

    private final AiService aiService;

    public AnalysisController(AiService aiService) {
        this.aiService = aiService;
    }

    @PostMapping
    public AnalysisResponse analyzeCode(@RequestBody AnalysisRequest request) {
        return aiService.analyzeCode(request);
    }
}
