import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Pessoa, Page } from '../core/model';
import { firstValueFrom } from 'rxjs';

export class PessoaFiltro {
  nome?: string;
  pagina: number = 0;
  itensPorPagina: number = 5;
}

@Injectable({
  providedIn: 'root'
})
export class PessoaService {
  pessoasUrl = 'http://localhost:8080/pessoas';
  private readonly headers = new HttpHeaders()
    .set('Authorization', 'Basic YWRtaW5AZXhhbXBsZS5jb206YWRtaW4=');

  constructor(private http: HttpClient) { }

  pesquisar(filtro: PessoaFiltro): Promise<Page<Pessoa>> {
    let params = new HttpParams()
      .set('page', filtro.pagina)
      .set('size', filtro.itensPorPagina);

    if (filtro.nome) {
      params = params.set('nome', filtro.nome);
    }

    return firstValueFrom(this.http.get<Page<Pessoa>>(`${this.pessoasUrl}`, {  headers: this.headers, params }))
  }

  listarTodas(): Promise<Pessoa[]> {
    return firstValueFrom(
      this.http.get<Page<Pessoa>>(this.pessoasUrl, { headers: this.headers })
    ).then(pagina => pagina.content);
  }

  excluir(codigo: number): Promise<void> {
    return firstValueFrom(this.http.delete<void>(`${this.pessoasUrl}/${codigo}`, { headers: this.headers }));
  }

  alterarStatus(codigo: number, ativo: boolean): Promise<void> {
    const acao = ativo ? 'ativar' : 'inativar';
    const headers = this.headers.set('Content-Type', 'application/json');

    return firstValueFrom(this.http.put<void>(`${this.pessoasUrl}/${codigo}/${acao}`, null, { headers }));
  }

  adicionar(pessoa: Pessoa): Promise<Pessoa> {
    const headers = new HttpHeaders()
      .append('Authorization', 'Basic YWRtaW5AZXhhbXBsZS5jb206YWRtaW4=')
      .append('Content-Type', 'application/json');

    return firstValueFrom(this.http.post<Pessoa>(this.pessoasUrl, pessoa, { headers }));
  }

}
