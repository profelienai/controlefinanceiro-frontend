import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';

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

  pesquisar(filtro: PessoaFiltro): Promise<any> {
    let params = new HttpParams()
      .set('page', filtro.pagina)
      .set('size', filtro.itensPorPagina);

    if (filtro.nome) {
      params = params.set('nome', filtro.nome);
    }

    return this.http.get(`${this.pessoasUrl}`, { headers: this.headers, params })
      .toPromise()
      .then((response: any) => {
        const pessoas = response['content'];

        const resultado = {
          pessoas,
          total: response['totalElements']
        };

        return resultado;
      });
  }

  listarTodas(): Promise<any> {
    return this.http.get(this.pessoasUrl, { headers: this.headers })
      .toPromise()
      .then((response: any) => response['content']);
  }

  excluir(codigo: number): Promise<void> {
    return this.http.delete<void>(`${this.pessoasUrl}/${codigo}`, { headers: this.headers }).toPromise();
  }

  alterarStatus(codigo: number, ativo: boolean): Promise<void> {
    const acao = ativo ? 'ativar' : 'inativar';
    const headers = this.headers.set('Content-Type', 'application/json');

    return this.http.put<void>(`${this.pessoasUrl}/${codigo}/${acao}`, null, { headers })
      .toPromise();
  }

}
