// @vitest-environment jsdom

import {
    describe,
    test,
    expect,
    vi,
    beforeEach,
    afterEach
} from "vitest";

import {
    render,
    screen,
    fireEvent,
    cleanup,
    waitFor
} from "@testing-library/react";

import "@testing-library/jest-dom/vitest";

import { ReservesTable } from "../Pages/reserves/components/ReservesTable.jsx";
import { getFields } from "../Pages/home/services/getFields.js";
import { obtenerReservas } from "../Pages/reserves/services/obtenerReservas.js";
import { enviarReserva } from "../Pages/reserves/services/enviarReserva.js";

import Swal from "sweetalert2";


// Simulación de las dependencias externas

vi.mock("../Context/useAuth.jsx", () => ({
    useAuth: () => ({
        token: "token-prueba"
    })
}));

vi.mock("react-router-dom", () => ({
    useLocation: () => ({
        state: null
    })
}));

vi.mock("../Pages/home/services/getFields.js", () => ({
    getFields: vi.fn()
}));

vi.mock("../Pages/reserves/services/obtenerReservas.js", () => ({
    obtenerReservas: vi.fn()
}));

vi.mock("../Pages/reserves/services/enviarReserva.js", () => ({
    enviarReserva: vi.fn()
}));

vi.mock("sweetalert2", () => ({
    default: {
        fire: vi.fn()
    }
}));


// Datos simulados

const campos = [
    {
        field_id: 1,
        name: "Campo 1",
        hora_ini: "08:00",
        hora_fin: "10:00"
    },
    {
        field_id: 2,
        name: "Campo 2",
        hora_ini: "16:00",
        hora_fin: "18:00"
    }
];

const fechaActual = new Date().toISOString().split("T")[0];

const reservas = [
    {
        field_id: 1,
        date: fechaActual,
        hour: "08:00"
    }
];


beforeEach(() => {

    vi.resetAllMocks();

    getFields.mockResolvedValue(campos);
    obtenerReservas.mockResolvedValue(reservas);
    enviarReserva.mockResolvedValue({});
    Swal.fire.mockResolvedValue({ isConfirmed: true });

});

afterEach(cleanup);


describe("Pruebas unitarias de ReservesTable", () => {

    // PU-10: Carga de campos

    test("Muestra los campos disponibles", async () => {

        render(<ReservesTable />);

        expect(
            await screen.findByRole("option", { name: "Campo 1" })
        ).toBeInTheDocument();

        expect(
            screen.getByRole("option", { name: "Campo 2" })
        ).toBeInTheDocument();

    });


    // PU-11: Selección inicial

    test("Selecciona automáticamente el primer campo", async () => {

        render(<ReservesTable />);

        await screen.findByRole("option", { name: "Campo 1" });

        expect(
            screen.getByRole("combobox")
        ).toHaveValue("Campo 1");

    });


    // PU-12: Generación de fechas

    test("Muestra diez días en la tabla de reservas", async () => {

        render(<ReservesTable />);

        await screen.findByRole("option", { name: "Campo 1" });

        const columnas = screen.getAllByRole("columnheader");

        // Diez días más la columna de horas
        expect(columnas).toHaveLength(11);

    });


    // PU-13: Generación de horarios

    test("Muestra los horarios correspondientes al campo", async () => {

        render(<ReservesTable />);

        expect(
            await screen.findByText("08:00")
        ).toBeInTheDocument();

        expect(screen.getByText("09:00")).toBeInTheDocument();
        expect(screen.getByText("10:00")).toBeInTheDocument();

        expect(screen.queryByText("11:00")).not.toBeInTheDocument();

    });


    // PU-14: Franja ocupada

    test("Deshabilita las franjas horarias reservadas", async () => {

        render(<ReservesTable />);

        const boton = await screen.findByRole("button", {
            name: "Reservado"
        });

        expect(boton).toBeDisabled();

    });


    // PU-15: Selección de una franja

    test("Permite seleccionar una franja horaria libre", async () => {

        render(<ReservesTable />);

        const botones = await screen.findAllByRole("button", {
            name: "Libre"
        });

        fireEvent.click(botones[0]);

        expect(
            screen.getByRole("button", { name: "✓" })
        ).toHaveClass("button-selected");

        expect(
            screen.queryByText("No has seleccionado ninguna celda")
        ).not.toBeInTheDocument();

    });


    // PU-16: Cambio de campo

    test("Reinicia la selección cuando se cambia de campo", async () => {

        render(<ReservesTable />);

        const botones = await screen.findAllByRole("button", {
            name: "Libre"
        });

        fireEvent.click(botones[0]);

        fireEvent.change(
            screen.getByRole("combobox"),
            { target: { value: "Campo 2" } }
        );

        expect(
            screen.getByText("No has seleccionado ninguna celda")
        ).toBeInTheDocument();

        expect(screen.getByText("16:00")).toBeInTheDocument();

        expect(screen.queryByText("08:00")).not.toBeInTheDocument();

    });


    // PU-17: Cancelación de reserva

    test("No envía la reserva si el usuario cancela", async () => {

        Swal.fire.mockResolvedValue({ isConfirmed: false });

        render(<ReservesTable />);

        await screen.findByRole("button", { name: "Reservado" });

        const botones = screen.getAllByRole("button", {
            name: "Libre"
        });

        fireEvent.click(botones[0]);

        fireEvent.click(
            screen.getByRole("button", { name: "Confirmar Reserva" })
        );

        await waitFor(() => {
            expect(Swal.fire).toHaveBeenCalledTimes(1);
        });

        expect(enviarReserva).not.toHaveBeenCalled();

    });


    // PU-18: Confirmación de reserva

    test("Envía la reserva cuando el usuario confirma", async () => {

        render(<ReservesTable />);

        await screen.findByRole("button", { name: "Reservado" });

        const botones = screen.getAllByRole("button", {
            name: "Libre"
        });

        fireEvent.click(botones[0]);

        fireEvent.click(
            screen.getByRole("button", { name: "Confirmar Reserva" })
        );

        await waitFor(() => {

            expect(enviarReserva).toHaveBeenCalledTimes(1);

        });

        const [reserva, token] = enviarReserva.mock.calls[0];

        expect(reserva.field_id).toBe(1);
        expect(reserva.hour).toBe("08:00");
        expect(reserva.date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
        expect(reserva.date).not.toBe(fechaActual);
        expect(token).toBe("token-prueba");

        await waitFor(() => {

            expect(obtenerReservas).toHaveBeenCalledTimes(2);

            expect(
                screen.getByText("No has seleccionado ninguna celda")
            ).toBeInTheDocument();

        });

    });


    // PU-19: Confirmación sin selección

    test("Deshabilita la confirmación si no hay una franja seleccionada", async () => {

        render(<ReservesTable />);

        await screen.findByRole("option", { name: "Campo 1" });

        expect(
            screen.getByRole("button", { name: "Confirmar Reserva" })
        ).toBeDisabled();

    });

});