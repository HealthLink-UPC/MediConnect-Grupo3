package com.example.mediconnect_project.Dto;

import lombok.Data;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

@Data
public class RecetaDto {
    private Long id_receta;
    // Número de la receta dentro de las del paciente (1, 2, 3…): es el mismo para el paciente y el médico
    private Long numero;
    private LocalDate fecha_emision;
    private LocalDate fecha_vencimiento;
    private String codigo_verificacion;
    private Integer estado_receta;
    private String estado_nombre;
    private Long id_paciente;
    private String nombre_paciente;
    private Long id_medico;
    private String nombre_medico;
    private List<DetalleRecetaDto> detalles = new ArrayList<>();
}
