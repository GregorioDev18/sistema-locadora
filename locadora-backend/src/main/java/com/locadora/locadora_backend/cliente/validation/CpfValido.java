package com.locadora.locadora_backend.cliente.validation;

import java.lang.annotation.Documented;
import java.lang.annotation.ElementType;
import java.lang.annotation.Retention;
import java.lang.annotation.RetentionPolicy;
import java.lang.annotation.Target;

import jakarta.validation.Constraint;
import jakarta.validation.Payload;

/**
 * Bean Validation customizada: valida o CPF pelos dígitos verificadores.
 * Aceita com ou sem máscara (000.000.000-00 ou 00000000000).
 */
@Documented
@Constraint(validatedBy = CpfValidator.class)
@Target({ ElementType.FIELD, ElementType.PARAMETER })
@Retention(RetentionPolicy.RUNTIME)
public @interface CpfValido {

    String message() default "O CPF informado é inválido.";

    Class<?>[] groups() default {};

    Class<? extends Payload>[] payload() default {};
}