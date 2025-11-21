import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ExportExcelService } from '../services/export-excel.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'export-excel';


  users: any[] = [
    { ID: 1, NomeCompleto: 'João Silva', CidadeResidencia: 'São Paulo', Idade: 30, Sexo: 'M', CPF: '123.456.789-00' },
    { ID: 2, NomeCompleto: 'Maria Souza', CidadeResidencia: 'Rio de Janeiro', Idade: 28, Sexo: 'F', CPF: '987.654.321-00' },
    { ID: 3, NomeCompleto: 'Pedro Oliveira', CidadeResidencia: 'Belo Horizonte', Idade: 35, Sexo: 'M', CPF: '111.222.333-44' },
    { ID: 4, NomeCompleto: 'Ana Pereira', CidadeResidencia: 'Curitiba', Idade: 27, Sexo: 'F', CPF: '222.333.444-55' },
    { ID: 5, NomeCompleto: 'Ricardo Gomes', CidadeResidencia: 'Porto Alegre', Idade: 42, Sexo: 'M', CPF: '333.444.555-66' },
    { ID: 6, NomeCompleto: 'Larissa Mendes', CidadeResidencia: 'Fortaleza', Idade: 31, Sexo: 'F', CPF: '444.555.666-77' },
    { ID: 7, NomeCompleto: 'Marcos Díaz', CidadeResidencia: 'Recife', Idade: 29, Sexo: 'M', CPF: '555.666.777-88' },
    { ID: 8, NomeCompleto: 'Clara Ribeiro', CidadeResidencia: 'Manaus', Idade: 24, Sexo: 'F', CPF: '666.777.888-99' },
    { ID: 9, NomeCompleto: 'Gustavo Lima', CidadeResidencia: 'Belém', Idade: 38, Sexo: 'M', CPF: '777.888.999-00' },
    { ID: 10, NomeCompleto: 'Beatriz Cardoso', CidadeResidencia: 'Goiânia', Idade: 33, Sexo: 'F', CPF: '888.999.000-11' },
    { ID: 11, NomeCompleto: 'Felipe Santos', CidadeResidencia: 'Florianópolis', Idade: 36, Sexo: 'M', CPF: '999.000.111-22' },
    { ID: 12, NomeCompleto: 'Patrícia Nunes', CidadeResidencia: 'São Luís', Idade: 26, Sexo: 'F', CPF: '101.202.303-44' },
    { ID: 13, NomeCompleto: 'André Castro', CidadeResidencia: 'Campinas', Idade: 40, Sexo: 'M', CPF: '202.303.404-55' }
  ];
  columnHeaders: string[] = ['Cód. Cliente', 'Nome Completo', 'Cidade de Residência', 'Idade', 'Sexo', 'CPF'];

  constructor(private excelService: ExportExcelService) { }

  // Função chamada pelo botão, deve ser async
  async exportDataWithExcelJS(): Promise<void> {
    const filename = 'Relatorio';
    await this.excelService.exportToExcelJs(this.users, this.columnHeaders, filename);
  }
}
