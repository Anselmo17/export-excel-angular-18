import { Injectable } from '@angular/core';
import * as ExcelJS from 'exceljs'; // Importe como ExcelJS para melhor compatibilidade
import { saveAs } from 'file-saver';

@Injectable({
  providedIn: 'root'
})
export class ExportExcelService {

  constructor() { }
  
  /**
   * Exporta dados dinâmicos para um arquivo Excel com logo e título usando ExcelJS.
   * @param data Os dados a serem exportados (array de objetos).
   * @param headers Os nomes das colunas (array de strings).
   * @param filename O nome do arquivo (sem extensão).
   */
  async exportToExcelJs(data: any[], headers: string[], filename: string): Promise<void> {
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet('Relatório');

    // 1. Adicionar o Título (célula A1)
    const titleCell = worksheet.getCell('C1');
    titleCell.value = 'Relatório de usuários';
    titleCell.font = { name: 'Arial', size: 20, bold: true };
    titleCell.alignment = { vertical: 'middle', horizontal: 'center' };
    titleCell.fill = {
      type: 'pattern',
      pattern: 'solid',
      fgColor: { argb: 'FFFF0000' } // vermelho
    };
    titleCell.font = { name: 'Arial', size: 20, bold: true, color: { argb: 'FFFFFFFF' } }; // letra branca
    worksheet.mergeCells('C1:F8'); // Mescla células para o título

    // 2. Adicionar o Logo do Santander
    // Adiciona a imagem ao workbook e obtém o ID
    // Carrega a imagem da pasta 'assets/images' (ajuste o caminho conforme sua estrutura)
    const imagePath = 'assets/images/logo.png';
    const resp = await fetch(imagePath);
    if (!resp.ok) {
      throw new Error(`Não foi possível carregar a imagem: ${imagePath}`);
    }
    const arrayBuffer = await resp.arrayBuffer();
    const logoId = workbook.addImage({
      buffer: arrayBuffer,
      extension: 'png'
    });

    // Adiciona a imagem na planilha, definindo a posição e o tamanho (células A1 a B8)
    worksheet.addImage(logoId, 'A1:B8');

    // 3. Adicionar os Cabeçalhos Dinâmicos
    // Os cabeçalhos começarão logo abaixo da área do logo e título (linha 8, por exemplo)
    const headerRow = worksheet.addRow(headers);
    headerRow.eachCell((cell:any) => {
      cell.fill = {
        type: 'pattern',
        pattern: 'solid',
        fgColor: { argb: 'FFFFA000' } // Cor de fundo laranja/amarelo para o Santander
      };
      cell.font = { bold: true, color: { argb: 'FF000000' } };
      cell.alignment = { vertical: 'middle', horizontal: 'center' };
      cell.border = { top: { style: 'thin' }, left: { style: 'thin' }, bottom: { style: 'thin' }, right: { style: 'thin' } };
    });

    // 4. Adicionar os Dados Dinâmicos
    data.forEach(d => {
      worksheet.addRow(Object.values(d));
    });

    // 5. Ajustar a largura das colunas e formatação geral
    worksheet.columns.forEach((column:any) => {
      column.width = 20; // Largura padrão
    });

    // 6. Gerar o buffer e salvar o arquivo
    const buffer = await workbook.xlsx.writeBuffer();
    this.saveAsExcelFile(buffer, filename);
  }


  private saveAsExcelFile(buffer: any, fileName: string): void {
    const data: Blob = new Blob([buffer], {
      type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8'
    });
    const timestamp = new Date().getTime(); 
    saveAs(data, fileName + '_' + timestamp + '.xlsx');
  }
}
