import { NextRequest, NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';
import { Lot, LotFormData, ApiResponse } from '@/app/types';

const CSV_FILE_PATH = path.join(process.cwd(), 'data', 'lots.csv');
const CSV_HEADER = 'date,matiere_premiere,numero_lot,quantite\n';

/**
 * Assure que le fichier CSV existe, sinon le crée avec l'en-tête
 */
async function ensureCsvExists(): Promise<void> {
  try {
    const dataDir = path.join(process.cwd(), 'data');

    // Créer le répertoire data s'il n'existe pas
    try {
      await fs.access(dataDir);
    } catch {
      await fs.mkdir(dataDir, { recursive: true });
    }

    // Vérifier si le fichier CSV existe
    try {
      await fs.access(CSV_FILE_PATH);
    } catch {
      // Le fichier n'existe pas, le créer avec l'en-tête
      await fs.writeFile(CSV_FILE_PATH, CSV_HEADER, 'utf-8');
    }
  } catch (error) {
    console.error('Erreur lors de la création du fichier CSV:', error);
    throw error;
  }
}

/**
 * Parse une ligne CSV en tenant compte des valeurs entre guillemets
 */
function parseCsvLine(line: string): string[] {
  const result: string[] = [];
  let current = '';
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const char = line[i];

    if (char === '"') {
      inQuotes = !inQuotes;
    } else if (char === ',' && !inQuotes) {
      result.push(current.trim());
      current = '';
    } else {
      current += char;
    }
  }

  result.push(current.trim());
  return result;
}

/**
 * Échappe les valeurs pour le CSV (ajoute des guillemets si nécessaire)
 */
function escapeCsvValue(value: string): string {
  if (value.includes(',') || value.includes('"') || value.includes('\n')) {
    return `"${value.replace(/"/g, '""')}"`;
  }
  return value;
}

/**
 * GET /api/lots - Récupère tous les lots
 */
export async function GET(request: NextRequest): Promise<NextResponse<ApiResponse<Lot[]>>> {
  try {
    await ensureCsvExists();

    const fileContent = await fs.readFile(CSV_FILE_PATH, 'utf-8');
    const lines = fileContent.split('\n').filter(line => line.trim() !== '');

    // Ignorer l'en-tête
    const dataLines = lines.slice(1);

    const lots: Lot[] = dataLines.map(line => {
      const [date, matierePremiere, numeroLot, quantite] = parseCsvLine(line);

      return {
        date,
        matierePremiere: matierePremiere as Lot['matierePremiere'],
        numeroLot,
        quantite: quantite || undefined,
      };
    });

    return NextResponse.json({
      success: true,
      data: lots,
    });
  } catch (error) {
    console.error('Erreur lors de la lecture des lots:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Erreur lors de la lecture des lots',
      },
      { status: 500 }
    );
  }
}

/**
 * POST /api/lots - Ajoute un nouveau lot
 */
export async function POST(request: NextRequest): Promise<NextResponse<ApiResponse<Lot>>> {
  try {
    const body: LotFormData = await request.json();

    // Validation
    if (!body.matierePremiere || !body.numeroLot) {
      return NextResponse.json(
        {
          success: false,
          error: 'La matière première et le numéro de lot sont requis',
        },
        { status: 400 }
      );
    }

    await ensureCsvExists();

    // Créer le nouveau lot avec la date du jour
    const dateAujourdhui = new Date().toISOString().split('T')[0]; // Format YYYY-MM-DD
    const nouveauLot: Lot = {
      date: dateAujourdhui,
      matierePremiere: body.matierePremiere,
      numeroLot: body.numeroLot,
      quantite: body.quantite || undefined,
    };

    // Préparer la ligne CSV
    const csvLine = [
      escapeCsvValue(nouveauLot.date),
      escapeCsvValue(nouveauLot.matierePremiere),
      escapeCsvValue(nouveauLot.numeroLot),
      escapeCsvValue(nouveauLot.quantite || ''),
    ].join(',') + '\n';

    // Ajouter la ligne au fichier CSV
    await fs.appendFile(CSV_FILE_PATH, csvLine, 'utf-8');

    return NextResponse.json({
      success: true,
      data: nouveauLot,
    });
  } catch (error) {
    console.error('Erreur lors de l\'ajout du lot:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Erreur lors de l\'ajout du lot',
      },
      { status: 500 }
    );
  }
}
