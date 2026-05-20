package com.upiiz.eje12_PCRU_4cm1.controllers;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class CalculosController {

    @GetMapping("/calculos")
    public String calculosVarios(){
        return "calculos";
    }
}