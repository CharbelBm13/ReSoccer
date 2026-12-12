// @vitest-environment jsdom
import { describe, test, expect, vi, afterEach } from "vitest";
import {
    render,
    screen,
    fireEvent,
    cleanup,
    waitFor
} from "@testing-library/react";

import "@testing-library/jest-dom/vitest";
import { RegisterForm } from "../pages/auth/components/RegisterForm.jsx";

afterEach(cleanup);

describe("Pruebas unitarias de RegisterForm", () => {

    // PU-01: Renderizado del formulario
    test("El formulario se renderiza correctamente", () => {

        render(<RegisterForm onSubmit={vi.fn()} />);

        expect(
            screen.getByPlaceholderText("Correo Electrónico")
        ).toBeInTheDocument();

        expect(
            screen.getByRole("button", { name: "Registrarse" })
        ).toBeInTheDocument();
    });


    // PU-02: Campos obligatorios
    test("No permite enviar un formulario vacío", async () => {

        const onSubmit = vi.fn();

        render(<RegisterForm onSubmit={onSubmit} />);

        fireEvent.click(
            screen.getByRole("button", { name: "Registrarse" })
        );

        const errores = await screen.findAllByText(
            /Este campo es obligatorio/
        );

        expect(errores).toHaveLength(7);
        expect(onSubmit).not.toHaveBeenCalled();
    });


    // PU-03: Validación del correo electrónico
    test("Detecta un correo electrónico inválido", async () => {

        render(<RegisterForm onSubmit={vi.fn()} />);

        fireEvent.change(
            screen.getByPlaceholderText("Correo Electrónico"),
            { target: { value: "usuario@gmail" } }
        );

        fireEvent.click(
            screen.getByRole("button", { name: "Registrarse" })
        );

        expect(
            await screen.findByText(/Formato de Email Invalido/)
        ).toBeInTheDocument();
    });


    // PU-04: Edad mínima
    test("No permite una edad inferior a 16 años", async () => {

        render(<RegisterForm onSubmit={vi.fn()} />);

        fireEvent.change(
            screen.getByPlaceholderText("23"),
            { target: { value: "15" } }
        );

        fireEvent.click(
            screen.getByRole("button", { name: "Registrarse" })
        );

        expect(
            await screen.findByText(/Debe tener 16 años/)
        ).toBeInTheDocument();
    });


    // PU-05: Teléfono inferior a 9 dígitos
    test("No permite un teléfono de menos de 9 dígitos", async () => {

        render(<RegisterForm onSubmit={vi.fn()} />);

        fireEvent.change(
            screen.getByPlaceholderText("657493242"),
            { target: { value: "61234567" } }
        );

        fireEvent.click(
            screen.getByRole("button", { name: "Registrarse" })
        );

        expect(
            await screen.findByText(/Formato de Teléfono no Válido/)
        ).toBeInTheDocument();
    });


    // PU-06: Teléfono superior a 9 dígitos
    test("No permite un teléfono de más de 9 dígitos", async () => {

        render(<RegisterForm onSubmit={vi.fn()} />);

        fireEvent.change(
            screen.getByPlaceholderText("657493242"),
            { target: { value: "6123456789" } }
        );

        fireEvent.click(
            screen.getByRole("button", { name: "Registrarse" })
        );

        expect(
            await screen.findByText(/Formato de Teléfono no Válido/)
        ).toBeInTheDocument();
    });


    // PU-07: Longitud mínima de la contraseña
    test("No permite una contraseña de menos de 8 caracteres", async () => {

        render(<RegisterForm onSubmit={vi.fn()} />);

        fireEvent.change(
            screen.getByPlaceholderText("Contraseña", { exact: true }),
            { target: { value: "abc1234" } }
        );

        fireEvent.click(
            screen.getByRole("button", { name: "Registrarse" })
        );

        expect(
            await screen.findByText(
                /La Contraseña debe tener al menos 8 Caracteres/
            )
        ).toBeInTheDocument();
    });


    // PU-08: Coincidencia de contraseñas
    test("No permite contraseñas diferentes", async () => {

        render(<RegisterForm onSubmit={vi.fn()} />);

        fireEvent.change(
            screen.getByPlaceholderText("Contraseña", { exact: true }),
            { target: { value: "abc12345" } }
        );

        fireEvent.change(
            screen.getByPlaceholderText("Repetir Contraseña"),
            { target: { value: "abc12346" } }
        );

        fireEvent.click(
            screen.getByRole("button", { name: "Registrarse" })
        );

        expect(
            await screen.findByText(
                /Las Contraseñas deben de Coincidir/
            )
        ).toBeInTheDocument();
    });


    // PU-09: Envío correcto del formulario
    test("Permite enviar un formulario con datos válidos", async () => {

        const onSubmit = vi.fn();

        render(<RegisterForm onSubmit={onSubmit} />);

        fireEvent.change(
            screen.getByPlaceholderText("Carlos"),
            { target: { value: "Carlos" } }
        );

        fireEvent.change(
            screen.getByPlaceholderText("Barrera"),
            { target: { value: "Barrera" } }
        );

        fireEvent.change(
            screen.getByPlaceholderText("Correo Electrónico"),
            { target: { value: "usuario@gmail.com" } }
        );

        fireEvent.change(
            screen.getByPlaceholderText("657493242"),
            { target: { value: "612345678" } }
        );

        fireEvent.change(
            screen.getByPlaceholderText("23"),
            { target: { value: "16" } }
        );

        fireEvent.change(
            screen.getByPlaceholderText("Contraseña", { exact: true }),
            { target: { value: "abc12345" } }
        );

        fireEvent.change(
            screen.getByPlaceholderText("Repetir Contraseña"),
            { target: { value: "abc12345" } }
        );

        fireEvent.click(
            screen.getByRole("button", { name: "Registrarse" })
        );

        await waitFor(() => {
            expect(onSubmit).toHaveBeenCalledTimes(1);
        });

        expect(onSubmit.mock.calls[0][0]).toEqual({
            nombre: "Carlos",
            apellido: "Barrera",
            mail: "usuario@gmail.com",
            phone: "612345678",
            age: "16",
            pass: "abc12345",
            repass: "abc12345"
        });
    });

});