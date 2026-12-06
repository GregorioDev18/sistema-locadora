# Migrations pendentes

Os arquivos desta pasta **ainda não rodam**: o Flyway só lê `db/migration`.
Eles estão aqui porque dependem de dados que ainda não existem no projeto.

## V6__popular_locacoes.sql (módulo locacao, Ana)

Cria 5 locações de exemplo (2 devolvidas, 1 cancelada, 1 em andamento e 1 agendada) com 7 itens.

### Depende de

| Ordem | Migration | Responsável | O que precisa ter |
| ----- | --------- | ----------- | ----------------- |
| V4 | tipos e classificações | Rebeca | tipo, classificacao_etaria, classificacao_interna |
| V5 | mídias e exemplares | Leticia | midia e **pelo menos 5 exemplares** |
| V6 | locações | Ana | este arquivo |

Também usa os clientes da V3 (Raissa), buscados pelo CPF.

### Quando V4 e V5 já estiverem em `db/migration`, faça o seguinte

1. Mova `V6__popular_locacoes.sql` para `db/migration`.
2. Confira se o número dele é **o maior** de todas as migrations. Se a Rebeca ou a Leticia
   usaram outros números, renomeie (ex.: `V7__popular_locacoes.sql`).
3. **Apague o banco e deixe o backend criar de novo** (o banco é recriado sozinho ao iniciar):
   ```sql
   DROP DATABASE locacao_midias;
   ```
   Isso é necessário porque o Flyway dá erro quando aparece uma migration com número menor
   do que outra que já rodou.
4. Rode o backend e confira a tela de Locações.
5. Apague esta pasta `db/pendente`.

Se a V6 falhar com erro de valor nulo (`cannot be null`), é porque faltam exemplares
(precisa de no mínimo 5) ou algum cliente da V3 foi alterado.
