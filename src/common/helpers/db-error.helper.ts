import {
  ConflictException,
  InternalServerErrorException,
} from '@nestjs/common';

interface ErrorDb {
  code?: string;
  cause?: { code?: string };
}

/**
 * Obtiene el código SQLSTATE del error. Drizzle 0.45 envuelve el error de `pg`
 * en un Error con la propiedad `cause`, así que se revisa en ambos niveles.
 */
function obtenerCodigoSql(error: unknown): string | undefined {
  const err = error as ErrorDb | undefined;
  return err?.code ?? err?.cause?.code;
}

/**
 * Traduce los errores de PostgreSQL/Drizzle a excepciones HTTP:
 * - 23505 (unique_violation) -> 409 Conflict
 * - 23503 (foreign_key_violation) -> 409 Conflict
 * - cualquier otro -> 500
 */
export function manejarErrorDb(error: unknown): never {
  const codigo = obtenerCodigoSql(error);

  if (codigo === '23505') {
    throw new ConflictException(
      'Ya existe un registro con ese valor que debe ser único.',
    );
  }

  if (codigo === '23503') {
    throw new ConflictException(
      'El registro referenciado no existe o está siendo usado por otro registro.',
    );
  }

  throw new InternalServerErrorException(
    'Ocurrió un error inesperado al consultar la base de datos.',
  );
}
