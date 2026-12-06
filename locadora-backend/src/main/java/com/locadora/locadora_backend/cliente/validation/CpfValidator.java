package com.locadora.locadora_backend.cliente.validation;

import jakarta.validation.ConstraintValidator;
import jakarta.validation.ConstraintValidatorContext;

public class CpfValidator implements ConstraintValidator<CpfValido, String> {

    @Override
    public boolean isValid(String valor, ConstraintValidatorContext context) {
        // Campo vazio fica a cargo do @NotBlank.
        if (valor == null || valor.isBlank()) {
            return true;
        }
        return isCpfValido(valor);
    }

    public static String somenteDigitos(String valor) {
        return valor == null ? "" : valor.replaceAll("\\D", "");
    }

    public static boolean isCpfValido(String valor) {
        String cpf = somenteDigitos(valor);

        if (cpf.length() != 11) {
            return false;
        }

        // Rejeita sequências repetidas (000.000.000-00, 111.111.111-11...).
        if (cpf.chars().distinct().count() == 1) {
            return false;
        }

        int primeiroDigito = calcularDigito(cpf, 9);
        int segundoDigito = calcularDigito(cpf, 10);

        return primeiroDigito == Character.getNumericValue(cpf.charAt(9))
                && segundoDigito == Character.getNumericValue(cpf.charAt(10));
    }

    /**
     * Soma dos dígitos multiplicados por pesos decrescentes;
     * o dígito é 11 - (soma % 11), ou 0 quando o resultado passa de 9.
     */
    private static int calcularDigito(String cpf, int quantidade) {
        int soma = 0;
        int peso = quantidade + 1;

        for (int i = 0; i < quantidade; i++) {
            soma += Character.getNumericValue(cpf.charAt(i)) * peso--;
        }

        int resto = 11 - (soma % 11);
        return resto > 9 ? 0 : resto;
    }
}