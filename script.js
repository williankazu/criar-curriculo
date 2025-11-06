
        let experienciaCount = 0;
        let educacaoCount = 0;

        // Adicionar experiência
        function adicionarExperiencia() {
            const container = document.getElementById('experiencias-container');
            const id = ++experienciaCount;
            const html = `
                <div class="dynamic-item" id="exp-${id}">
                    <button class="button is-small is-danger remove-item-btn" onclick="removerExperiencia(${id})">
                        <i class="fas fa-times"></i>
                    </button>
                    <div class="field">
                        <label class="label">Cargo</label>
                        <input class="input" type="text" id="exp-cargo-${id}" placeholder="Desenvolvedor Full Stack" oninput="atualizarPreview()">
                    </div>
                    <div class="field">
                        <label class="label">Empresa</label>
                        <input class="input" type="text" id="exp-empresa-${id}" placeholder="Empresa XYZ" oninput="atualizarPreview()">
                    </div>
                    <div class="columns">
                        <div class="column">
                            <div class="field">
                                <label class="label">Data Início</label>
                                <input class="input" type="text" id="exp-inicio-${id}" placeholder="Jan 2020" oninput="atualizarPreview()">
                            </div>
                        </div>
                        <div class="column">
                            <div class="field">
                                <label class="label">Data Fim</label>
                                <input class="input" type="text" id="exp-fim-${id}" placeholder="Atual" oninput="atualizarPreview()">
                            </div>
                        </div>
                    </div>
                    <div class="field">
                        <label class="label">Descrição</label>
                        <textarea class="textarea" id="exp-desc-${id}" rows="3" placeholder="Descreva suas responsabilidades e conquistas..." oninput="atualizarPreview()"></textarea>
                    </div>
                </div>
            `;
            container.insertAdjacentHTML('beforeend', html);
            atualizarPreview();
        }

        function removerExperiencia(id) {
            document.getElementById(`exp-${id}`).remove();
            atualizarPreview();
        }

        // Adicionar educação
        function adicionarEducacao() {
            const container = document.getElementById('educacao-container');
            const id = ++educacaoCount;
            const html = `
                <div class="dynamic-item" id="edu-${id}">
                    <button class="button is-small is-danger remove-item-btn" onclick="removerEducacao(${id})">
                        <i class="fas fa-times"></i>
                    </button>
                    <div class="field">
                        <label class="label">Curso/Graduação</label>
                        <input class="input" type="text" id="edu-curso-${id}" placeholder="Bacharelado em Ciência da Computação" oninput="atualizarPreview()">
                    </div>
                    <div class="field">
                        <label class="label">Instituição</label>
                        <input class="input" type="text" id="edu-instituicao-${id}" placeholder="Universidade Federal" oninput="atualizarPreview()">
                    </div>
                    <div class="columns">
                        <div class="column">
                            <div class="field">
                                <label class="label">Data Início</label>
                                <input class="input" type="text" id="edu-inicio-${id}" placeholder="2016" oninput="atualizarPreview()">
                            </div>
                        </div>
                        <div class="column">
                            <div class="field">
                                <label class="label">Data Fim</label>
                                <input class="input" type="text" id="edu-fim-${id}" placeholder="2020" oninput="atualizarPreview()">
                            </div>
                        </div>
                    </div>
                </div>
            `;
            container.insertAdjacentHTML('beforeend', html);
            atualizarPreview();
        }

        function removerEducacao(id) {
            document.getElementById(`edu-${id}`).remove();
            atualizarPreview();
        }

        // Atualizar preview
        function atualizarPreview() {
            // Informações pessoais
            const nome = document.getElementById('nome').value || 'Seu Nome';
            const cargo = document.getElementById('cargo').value || 'Sua Profissão';
            const email = document.getElementById('email').value;
            const telefone = document.getElementById('telefone').value;
            const localizacao = document.getElementById('localizacao').value;
            const linkedin = document.getElementById('linkedin').value;

            document.getElementById('preview-nome').textContent = nome;
            document.getElementById('preview-cargo').textContent = cargo;

            // Contato
            document.getElementById('preview-email-container').innerHTML = email ? 
                `<i class="fas fa-envelope"></i> ${email}` : '';
            document.getElementById('preview-telefone-container').innerHTML = telefone ? 
                `<i class="fas fa-phone"></i> ${telefone}` : '';
            document.getElementById('preview-localizacao-container').innerHTML = localizacao ? 
                `<i class="fas fa-map-marker-alt"></i> ${localizacao}` : '';
            document.getElementById('preview-linkedin-container').innerHTML = linkedin ? 
                `<i class="fab fa-linkedin"></i> ${linkedin}` : '';

            // Resumo
            const resumo = document.getElementById('resumo').value;
            const resumoSection = document.getElementById('preview-resumo-section');
            if (resumo.trim()) {
                document.getElementById('preview-resumo').textContent = resumo;
                resumoSection.style.display = 'block';
            } else {
                resumoSection.style.display = 'none';
            }

            // Experiências
            const experienciasHtml = [];
            for (let i = 1; i <= experienciaCount; i++) {
                const cargoEl = document.getElementById(`exp-cargo-${i}`);
                if (!cargoEl) continue;
                
                const cargo = cargoEl.value;
                const empresa = document.getElementById(`exp-empresa-${i}`).value;
                const inicio = document.getElementById(`exp-inicio-${i}`).value;
                const fim = document.getElementById(`exp-fim-${i}`).value;
                const desc = document.getElementById(`exp-desc-${i}`).value;

                if (cargo || empresa) {
                    experienciasHtml.push(`
                        <div class="cv-item">
                            <div class="cv-item-header">
                                <div class="cv-item-title">${cargo || 'Cargo'}</div>
                                <div class="cv-item-date">${inicio}${fim ? ' - ' + fim : ''}</div>
                            </div>
                            <div class="cv-item-subtitle">${empresa || 'Empresa'}</div>
                            ${desc ? `<div class="cv-item-description">${desc}</div>` : ''}
                        </div>
                    `);
                }
            }

            const expSection = document.getElementById('preview-experiencia-section');
            if (experienciasHtml.length > 0) {
                document.getElementById('preview-experiencias').innerHTML = experienciasHtml.join('');
                expSection.style.display = 'block';
            } else {
                expSection.style.display = 'none';
            }

            // Educação
            const educacaoHtml = [];
            for (let i = 1; i <= educacaoCount; i++) {
                const cursoEl = document.getElementById(`edu-curso-${i}`);
                if (!cursoEl) continue;
                
                const curso = cursoEl.value;
                const instituicao = document.getElementById(`edu-instituicao-${i}`).value;
                const inicio = document.getElementById(`edu-inicio-${i}`).value;
                const fim = document.getElementById(`edu-fim-${i}`).value;

                if (curso || instituicao) {
                    educacaoHtml.push(`
                        <div class="cv-item">
                            <div class="cv-item-header">
                                <div class="cv-item-title">${curso || 'Curso'}</div>
                                <div class="cv-item-date">${inicio}${fim ? ' - ' + fim : ''}</div>
                            </div>
                            <div class="cv-item-subtitle">${instituicao || 'Instituição'}</div>
                        </div>
                    `);
                }
            }

            const eduSection = document.getElementById('preview-educacao-section');
            if (educacaoHtml.length > 0) {
                document.getElementById('preview-educacao').innerHTML = educacaoHtml.join('');
                eduSection.style.display = 'block';
            } else {
                eduSection.style.display = 'none';
            }

            // Habilidades
            const habilidades = document.getElementById('habilidades').value;
            const habSection = document.getElementById('preview-habilidades-section');
            if (habilidades.trim()) {
                const habArray = habilidades.split(',').map(h => h.trim()).filter(h => h);
                const habHtml = habArray.map(h => `<span class="skill-tag">${h}</span>`).join('');
                document.getElementById('preview-habilidades').innerHTML = habHtml;
                habSection.style.display = 'block';
            } else {
                habSection.style.display = 'none';
            }
        }

        // Gerar PDF
        function gerarPDF() {
            const element = document.getElementById('cv-preview');
            const nome = document.getElementById('nome').value || 'curriculo';
            const nomeArquivo = nome.replace(/\s+/g, '_').toLowerCase() + '_curriculo.pdf';

            const opt = {
                margin: 10,
                filename: nomeArquivo,
                image: { type: 'jpeg', quality: 0.98 },
                html2canvas: { scale: 2, useCORS: true },
                jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
            };

            html2pdf().set(opt).from(element).save();
        }

        // Gerar DOC
        async function gerarDOC() {
            const nome = document.getElementById('nome').value || 'Seu Nome';
            const cargo = document.getElementById('cargo').value || 'Sua Profissão';
            const email = document.getElementById('email').value;
            const telefone = document.getElementById('telefone').value;
            const localizacao = document.getElementById('localizacao').value;
            const linkedin = document.getElementById('linkedin').value;
            const resumo = document.getElementById('resumo').value;
            const habilidades = document.getElementById('habilidades').value;
            
            const nomeArquivo = nome.replace(/\s+/g, '_').toLowerCase() + '_curriculo.docx';

            // Criar array de parágrafos para o documento
            const children = [];

            // Header - Nome
            children.push(
                new docx.Paragraph({
                    text: nome,
                    heading: docx.HeadingLevel.HEADING_1,
                    alignment: docx.AlignmentType.CENTER,
                    spacing: { after: 100 }
                })
            );

            // Header - Cargo
            children.push(
                new docx.Paragraph({
                    text: cargo,
                    alignment: docx.AlignmentType.CENTER,
                    spacing: { after: 200 }
                })
            );

            // Contato
            let contatoTexto = [];
            if (email) contatoTexto.push(email);
            if (telefone) contatoTexto.push(telefone);
            if (localizacao) contatoTexto.push(localizacao);
            if (linkedin) contatoTexto.push(linkedin);
            
            if (contatoTexto.length > 0) {
                children.push(
                    new docx.Paragraph({
                        text: contatoTexto.join(' | '),
                        alignment: docx.AlignmentType.CENTER,
                        spacing: { after: 400 }
                    })
                );
            }

            // Resumo Profissional
            if (resumo.trim()) {
                children.push(
                    new docx.Paragraph({
                        text: 'RESUMO PROFISSIONAL',
                        heading: docx.HeadingLevel.HEADING_2,
                        spacing: { before: 200, after: 200 }
                    })
                );
                children.push(
                    new docx.Paragraph({
                        text: resumo,
                        spacing: { after: 400 },
                        alignment: docx.AlignmentType.JUSTIFIED
                    })
                );
            }

            // Experiência Profissional
            const experiencias = [];
            for (let i = 1; i <= experienciaCount; i++) {
                const cargoEl = document.getElementById(`exp-cargo-${i}`);
                if (!cargoEl) continue;
                
                const cargoExp = cargoEl.value;
                const empresa = document.getElementById(`exp-empresa-${i}`).value;
                const inicio = document.getElementById(`exp-inicio-${i}`).value;
                const fim = document.getElementById(`exp-fim-${i}`).value;
                const desc = document.getElementById(`exp-desc-${i}`).value;

                if (cargoExp || empresa) {
                    experiencias.push({ cargo: cargoExp, empresa, inicio, fim, desc });
                }
            }

            if (experiencias.length > 0) {
                children.push(
                    new docx.Paragraph({
                        text: 'EXPERIÊNCIA PROFISSIONAL',
                        heading: docx.HeadingLevel.HEADING_2,
                        spacing: { before: 200, after: 200 }
                    })
                );

                experiencias.forEach(exp => {
                    children.push(
                        new docx.Paragraph({
                            text: exp.cargo || 'Cargo',
                            bold: true,
                            spacing: { before: 100, after: 50 }
                        })
                    );
                    children.push(
                        new docx.Paragraph({
                            text: `${exp.empresa || 'Empresa'} | ${exp.inicio || ''}${exp.fim ? ' - ' + exp.fim : ''}`,
                            italics: true,
                            spacing: { after: 100 }
                        })
                    );
                    if (exp.desc) {
                        children.push(
                            new docx.Paragraph({
                                text: exp.desc,
                                spacing: { after: 200 },
                                alignment: docx.AlignmentType.JUSTIFIED
                            })
                        );
                    }
                });
            }

            // Educação
            const educacoes = [];
            for (let i = 1; i <= educacaoCount; i++) {
                const cursoEl = document.getElementById(`edu-curso-${i}`);
                if (!cursoEl) continue;
                
                const curso = cursoEl.value;
                const instituicao = document.getElementById(`edu-instituicao-${i}`).value;
                const inicio = document.getElementById(`edu-inicio-${i}`).value;
                const fim = document.getElementById(`edu-fim-${i}`).value;

                if (curso || instituicao) {
                    educacoes.push({ curso, instituicao, inicio, fim });
                }
            }

            if (educacoes.length > 0) {
                children.push(
                    new docx.Paragraph({
                        text: 'EDUCAÇÃO',
                        heading: docx.HeadingLevel.HEADING_2,
                        spacing: { before: 200, after: 200 }
                    })
                );

                educacoes.forEach(edu => {
                    children.push(
                        new docx.Paragraph({
                            text: edu.curso || 'Curso',
                            bold: true,
                            spacing: { before: 100, after: 50 }
                        })
                    );
                    children.push(
                        new docx.Paragraph({
                            text: `${edu.instituicao || 'Instituição'} | ${edu.inicio || ''}${edu.fim ? ' - ' + edu.fim : ''}`,
                            italics: true,
                            spacing: { after: 200 }
                        })
                    );
                });
            }

            // Habilidades
            if (habilidades.trim()) {
                children.push(
                    new docx.Paragraph({
                        text: 'HABILIDADES',
                        heading: docx.HeadingLevel.HEADING_2,
                        spacing: { before: 200, after: 200 }
                    })
                );
                
                const habArray = habilidades.split(',').map(h => h.trim()).filter(h => h);
                children.push(
                    new docx.Paragraph({
                        text: habArray.join(' • '),
                        spacing: { after: 200 }
                    })
                );
            }

            // Criar documento
            const doc = new docx.Document({
                sections: [{
                    properties: {
                        page: {
                            margin: {
                                top: 720,
                                right: 720,
                                bottom: 720,
                                left: 720
                            }
                        }
                    },
                    children: children
                }]
            });

            // Gerar e baixar
            const blob = await docx.Packer.toBlob(doc);
            saveAs(blob, nomeArquivo);
        }

        // Limpar formulário
        function limparFormulario() {
            if (confirm('Tem certeza que deseja limpar todos os dados?')) {
                // Limpar campos de texto
                document.querySelectorAll('input, textarea').forEach(el => el.value = '');
                
                // Remover experiências e educação
                document.getElementById('experiencias-container').innerHTML = '';
                document.getElementById('educacao-container').innerHTML = '';
                
                experienciaCount = 0;
                educacaoCount = 0;
                
                atualizarPreview();
            }
        }

        // Adicionar itens iniciais ao carregar
        window.onload = function() {
            adicionarExperiencia();
            adicionarEducacao();
        };
    