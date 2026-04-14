package com.example.codeexplain.model;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class AnalysisResponse {
    private String explanation;
    private String bugs;
    private String complexity;
    private String improvedCode;
}
