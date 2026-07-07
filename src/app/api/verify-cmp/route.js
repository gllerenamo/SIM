import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    const { cmp } = await request.json();

    if (!cmp) {
      return NextResponse.json(
        { valid: false, error: 'El campo CMP es requerido.' },
        { status: 400 }
      );
    }

    // Limpiar espacios en blanco
    const cleanCmp = cmp.trim();

    // Expresión regular para validar formato CMP: Numérico de 4 a 6 dígitos en el Perú.
    const cmpRegex = /^\d{4,6}$/;

    if (!cmpRegex.test(cleanCmp)) {
      return NextResponse.json(
        {
          valid: false,
          error: 'Código CMP no válido. Debe tener entre 4 y 6 dígitos numéricos.',
        },
        { status: 400 }
      );
    }

    // Mapeo de médicos simulados para demostrar comportamiento dinámico en el MVP
    const mockDoctors = {
      '12345': 'Dr. Fernando Mendoza (Endocrinología)',
      '24860': 'Dra. Camila Vargas (Cardiología)',
      '99999': 'Dra. Julia Ruiz (Nefrología)',
      '77777': 'Dr. Alberto Loayza (Radiología)',
    };

    const doctorName = mockDoctors[cleanCmp] || 'Médico Verificado (CMP General)';

    return NextResponse.json({
      valid: true,
      doctorName,
      cmp: cleanCmp,
    });
  } catch (error) {
    console.error('Error verifying CMP:', error);
    return NextResponse.json(
      { valid: false, error: 'Error interno al verificar el CMP.' },
      { status: 500 }
    );
  }
}
