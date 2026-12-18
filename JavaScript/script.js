const BtnSumit = document.querySelector('.Btn-submit1');
const BtnSubmit = document.querySelector('.Btn-submit2');
const BtnSubmit3 = document.querySelector('.Btn-submit3');
const BtnImprimir = document.querySelector('.BtnImprimir');
const BtnSalvarPdf = document.getElementById('BtnSalvarPdf');
const BtnPrintVoltar = document.querySelector('.BtnPrintVoltar');
const Voltar = document.querySelector('.Voltar');
const BtnFinalizar = document.querySelector('.BtnFinalizar');
let WhatsappCv = document.getElementById('WhatsappCv');
let EstadosCv = document.getElementById('Estados');
let github = document.getElementById('RadioGithub');
let linkedin = document.getElementById('RadioLinkedIn');
let todas = document.getElementById('Todas');
let InputGithub = document.getElementById('InputGithub');
let InputLinkedIn = document.getElementById('InputLinkedIn');
let GithubCv = document.getElementById('GithubCv');
let LinkedInCv = document.getElementById('LinkedInCv');
let DivEtapa1 = document.getElementById('DivEtapa1');
let DivEtapa2 = document.getElementById('DivEtapa2');
let DivEtapa3 = document.getElementById('DivEtapa3');
let Objetivos = document.getElementById('Objetivos');
let H2ObjetivoCv = document.getElementById('H2ObjetivoCv');
let ObjetivoCv = document.getElementById('ObjetivoCv');
let DivNomeEscola = document.getElementById('DivNomeEscola');
let H2FormacaoCv = document.getElementById('H2FormacaoCv');
let Avançar = document.getElementById('Avançar');
let InputTSSim = document.getElementById('InputNivelTSSim');
let InputTSNao = document.getElementById('InputNivelTSNao');
let DivInstituição = document.getElementById('DivInstituição');
let DivInstituicao2 = document.getElementById('DivInstituicao2');
let FormFormulario1 = document.getElementById('FormFormulario1');
let FormFormulario2 = document.getElementById('FormFormulario2');
let A4Social = document.querySelector('.A4Social');

// --- NOVAS DECLARAÇÕES E LÓGICA DE FOTO E RESET ---
const IncluirFoto = document.getElementById('IncluirFoto');
const ControleFotoUpload = document.getElementById('ControleFotoUpload');
const FotoInput = document.getElementById('FotoInput');
const FotoNomeArquivo = document.getElementById('FotoNomeArquivo');
const FotoCvContainer = document.getElementById('FotoCvContainer');
const FotoCv = document.getElementById('FotoCv');
const CvHeader = document.getElementById('CvHeader');
const BtnAlinhamentos = document.querySelectorAll('.BtnAlinhamento');
const BtnResetarDados = document.getElementById('BtnResetarDados');
const ConfirmacaoLimpar = document.getElementById('ConfirmacaoLimpar');
const BtnConfirmarLimpar = document.getElementById('BtnConfirmarLimpar');
const BtnCancelarLimpar = document.getElementById('BtnCancelarLimpar');

// Controle do switch de inclusão de foto
if (IncluirFoto) {
    IncluirFoto.addEventListener('change', () => {
        if (IncluirFoto.checked) {
            ControleFotoUpload.style.display = 'flex';
            FotoCvContainer.style.display = 'block';
        } else {
            ControleFotoUpload.style.display = 'none';
            FotoCvContainer.style.display = 'none';
            FotoCv.src = '';
            FotoNomeArquivo.innerText = "Nenhuma foto selecionada";
            localStorage.removeItem('kelcv_foto_base64');
        }
        window.salvarDadosLocalmente();
    });
}

// Leitura e compressão da foto de perfil
if (FotoInput) {
    FotoInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            FotoNomeArquivo.innerText = file.name;
            lerECompactarImagem(file, (base64) => {
                FotoCv.src = base64;
                localStorage.setItem('kelcv_foto_base64', base64);
                window.salvarDadosLocalmente();
            });
        }
    });
}

// Alinhamento da foto
BtnAlinhamentos.forEach(btn => {
    btn.addEventListener('click', () => {
        BtnAlinhamentos.forEach(b => {
            b.classList.remove('active');
            b.style.background = 'white';
            b.style.color = 'var(--Botoes)';
        });
        btn.classList.add('active');
        btn.style.background = 'var(--Botoes)';
        btn.style.color = 'white';
        
        const posicao = btn.getAttribute('data-posicao');
        aplicarAlinhamentoFoto(posicao);
        window.salvarDadosLocalmente();
    });
});

function aplicarAlinhamentoFoto(posicao) {
    if (!CvHeader) return;
    CvHeader.classList.remove('alinhamento-esquerda', 'alinhamento-centro', 'alinhamento-direita');
    CvHeader.classList.add(`alinhamento-${posicao}`);
}

function lerECompactarImagem(file, callback) {
    const reader = new FileReader();
    reader.onload = function(e) {
        const img = new Image();
        img.onload = function() {
            const canvas = document.createElement('canvas');
            const max_size = 300;
            let width = img.width;
            let height = img.height;
            
            if (width > height) {
                if (width > max_size) {
                    height *= max_size / width;
                    width = max_size;
                }
            } else {
                if (height > max_size) {
                    width *= max_size / height;
                    height = max_size;
                }
            }
            
            canvas.width = width;
            canvas.height = height;
            const ctx = canvas.getContext('2d');
            ctx.drawImage(img, 0, 0, width, height);
            
            const dataUrl = canvas.toDataURL('image/jpeg', 0.8);
            callback(dataUrl);
        };
        img.src = e.target.result;
    };
    reader.readAsDataURL(file);
}

// Botão de reset de dados (confirmação inline abaixo do botão)
if (BtnResetarDados && ConfirmacaoLimpar) {
    BtnResetarDados.addEventListener('click', () => {
        ConfirmacaoLimpar.style.display = 'block';
        ConfirmacaoLimpar.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
}

if (BtnConfirmarLimpar) {
    BtnConfirmarLimpar.addEventListener('click', () => {
        localStorage.removeItem('kelcv_dados_curriculo');
        localStorage.removeItem('kelcv_foto_base64');
        location.reload();
    });
}

if (BtnCancelarLimpar && ConfirmacaoLimpar) {
    BtnCancelarLimpar.addEventListener('click', () => {
        ConfirmacaoLimpar.style.display = 'none';
    });
}

// --- CONTROLE DA LINHA DE ETAPAS (STEPPER) ---
function atualizarEtapa(etapaAtual) {
    const steps = document.querySelectorAll('#StepperEtapas .stepper-step');
    const lineFill = document.getElementById('StepperLineFill');

    steps.forEach((stepEl) => {
        const stepNum = parseInt(stepEl.getAttribute('data-step'), 10);
        stepEl.classList.remove('active', 'completed');
        stepEl.removeAttribute('aria-current');

        if (stepNum < etapaAtual) {
            stepEl.classList.add('completed');
        } else if (stepNum === etapaAtual) {
            stepEl.classList.add('active');
            stepEl.setAttribute('aria-current', 'step');
        }
    });

    if (lineFill && steps.length > 1) {
        const percentual = ((etapaAtual - 1) / (steps.length - 1)) * 100;
        lineFill.style.width = `${percentual}%`;
    }
}

// --- VALIDAÇÃO INTELIGENTE POR ETAPA ---
function limparAvisoEtapa(avisoId, containerEl) {
    const aviso = document.getElementById(avisoId);
    if (aviso) {
        aviso.style.display = 'none';
        aviso.innerHTML = '';
    }
    if (containerEl) {
        containerEl.querySelectorAll('.campo-pendente').forEach((el) => {
            el.classList.remove('campo-pendente');
        });
    }
}

function exibirAvisoEtapa(avisoId, camposFaltantes) {
    const aviso = document.getElementById(avisoId);
    if (!aviso || camposFaltantes.length === 0) return;

    const nomesCampos = camposFaltantes.map((c) => c.label).join(', ');
    aviso.innerHTML = `<strong>Atenção:</strong> Você começou a preencher esta etapa, mas há caixa(s) de texto sem preencher: <strong>${nomesCampos}</strong>. Preencha os campos destacados para continuar.`;
    aviso.style.display = 'block';

    camposFaltantes.forEach((c) => {
        if (c.el) c.el.classList.add('campo-pendente');
    });

    const primeiro = camposFaltantes[0].el;
    if (primeiro) {
        primeiro.focus();
        primeiro.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
}

function campoVazio(el) {
    if (!el) return true;
    const val = el.value.trim();
    return val === '' || val === 'Selecione o Estado';
}

function validarEtapa1() {
    limparAvisoEtapa('AvisoEtapa1', DivEtapa1);

    const nomeEl = document.getElementById('Nome');
    const estadosEl = document.getElementById('Estados');
    const cidadeEl = document.getElementById('Cidade');
    const emailEl = document.getElementById('Email');
    const dddEl = document.getElementById('DDD');
    const whatsappEl = document.getElementById('whatsapp');
    const githubVisivel = github.checked || todas.checked;
    const linkedinVisivel = linkedin.checked || todas.checked;

    const campos = [
        { el: nomeEl, label: 'Nome completo' },
        { el: estadosEl, label: 'Estado' },
        { el: cidadeEl, label: 'Cidade' },
        { el: emailEl, label: 'E-mail' },
        { el: dddEl, label: 'DDD' },
        { el: whatsappEl, label: 'WhatsApp' }
    ];

    if (githubVisivel) {
        campos.push({ el: InputGithub, label: 'GitHub' });
    }
    if (linkedinVisivel) {
        campos.push({ el: InputLinkedIn, label: 'LinkedIn' });
    }

    const algumCampoPreenchido =
        campos.some((c) => !campoVazio(c.el)) ||
        github.checked ||
        linkedin.checked ||
        todas.checked ||
        (IncluirFoto && IncluirFoto.checked);

    // Se o usuário não preencheu nada, pode prosseguir para analisar o site
    if (!algumCampoPreenchido) {
        return true;
    }

    const camposFaltantes = campos.filter((c) => campoVazio(c.el));
    if (camposFaltantes.length > 0) {
        exibirAvisoEtapa('AvisoEtapa1', camposFaltantes);
        return false;
    }

    return true;
}

function validarEtapa2() {
    limparAvisoEtapa('AvisoEtapa2', DivEtapa2);

    const objetivosEl = document.getElementById('Objetivos');
    const incompletoEl = document.getElementById('incompleto');
    const completoEl = document.getElementById('completo');
    const colegioEl = document.getElementById('Colegio');
    const dataFormacaoEl = document.getElementById('DataDeFormação');
    const cursoEl = document.getElementById('Curso');
    const instituicaoEl = document.getElementById('NomeInstituicao');
    const anoConclusaoEl = document.getElementById('AnoConclusao');

    const iniciouCurso =
        !campoVazio(cursoEl) ||
        !campoVazio(instituicaoEl) ||
        !campoVazio(anoConclusaoEl);

    const algumCampoPreenchido =
        !campoVazio(objetivosEl) ||
        (incompletoEl && incompletoEl.checked) ||
        (completoEl && completoEl.checked) ||
        !campoVazio(colegioEl) ||
        !campoVazio(dataFormacaoEl) ||
        iniciouCurso ||
        (Array.isArray(window.cursos) && window.cursos.length > 0);

    // Se o usuário não preencheu nada nesta etapa, pode prosseguir
    if (!algumCampoPreenchido) {
        return true;
    }

    const camposFaltantes = [];
    if (campoVazio(objetivosEl)) {
        camposFaltantes.push({ el: objetivosEl, label: 'Objetivos' });
    }

    if (completoEl && completoEl.checked) {
        if (campoVazio(colegioEl)) {
            camposFaltantes.push({ el: colegioEl, label: 'Nome do colégio' });
        }
        if (campoVazio(dataFormacaoEl)) {
            camposFaltantes.push({ el: dataFormacaoEl, label: 'Ano de formação' });
        }
    }

    if (iniciouCurso) {
        if (campoVazio(cursoEl)) {
            camposFaltantes.push({ el: cursoEl, label: 'Curso' });
        }
        if (campoVazio(instituicaoEl)) {
            camposFaltantes.push({ el: instituicaoEl, label: 'Nome da instituição' });
        }
        if (campoVazio(anoConclusaoEl)) {
            camposFaltantes.push({ el: anoConclusaoEl, label: 'Ano de conclusão' });
        }
    }

    if (camposFaltantes.length > 0) {
        exibirAvisoEtapa('AvisoEtapa2', camposFaltantes);
        return false;
    }

    return true;
}

function validarEtapa3() {
    limparAvisoEtapa('AvisoEtapa3', FormFormulario2);

    const cargoEl = document.getElementById('Cargo');
    const empresaEl = document.getElementById('NomeEmpresa');
    const periodoEl = document.getElementById('Periodo');
    const descricaoEl = document.getElementById('DescricaoAtividades');
    const habilidadesEl = document.getElementById('Habilidades');
    const radioA = document.getElementById('A');
    const radioB = document.getElementById('B');
    const radioAB = document.getElementById('A/B');
    const radioOutros = document.getElementById('Outros');
    const inputOutrosEl = document.getElementById('InputOutros');
    const infoAdicionaisEl = document.getElementById('InformaçõesAdicionais');

    const iniciouExperiencia =
        !campoVazio(cargoEl) ||
        !campoVazio(empresaEl) ||
        !campoVazio(periodoEl) ||
        !campoVazio(descricaoEl);

    const algumaHabilitacaoMarcada =
        (radioA && radioA.checked) ||
        (radioB && radioB.checked) ||
        (radioAB && radioAB.checked) ||
        (radioOutros && radioOutros.checked);

    const algumCampoPreenchido =
        iniciouExperiencia ||
        !campoVazio(habilidadesEl) ||
        algumaHabilitacaoMarcada ||
        !campoVazio(inputOutrosEl) ||
        !campoVazio(infoAdicionaisEl) ||
        (Array.isArray(window.listaExperiencia) && window.listaExperiencia.length > 0) ||
        (Array.isArray(window.listaHabilidades) && window.listaHabilidades.length > 0) ||
        (Array.isArray(window.listaInfoAdicional) && window.listaInfoAdicional.length > 0);

    // Se o usuário não preencheu nada nesta etapa, pode prosseguir
    if (!algumCampoPreenchido) {
        return true;
    }

    const camposFaltantes = [];
    if (iniciouExperiencia) {
        if (campoVazio(cargoEl)) {
            camposFaltantes.push({ el: cargoEl, label: 'Cargo' });
        }
        if (campoVazio(empresaEl)) {
            camposFaltantes.push({ el: empresaEl, label: 'Nome da empresa' });
        }
        if (campoVazio(periodoEl)) {
            camposFaltantes.push({ el: periodoEl, label: 'Ano de entrada e saída' });
        }
        if (campoVazio(descricaoEl)) {
            camposFaltantes.push({ el: descricaoEl, label: 'Descrição das atividades' });
        }
    }

    if (radioOutros && radioOutros.checked && campoVazio(inputOutrosEl)) {
        camposFaltantes.push({ el: inputOutrosEl, label: 'Outras habilitações' });
    }

    if (camposFaltantes.length > 0) {
        exibirAvisoEtapa('AvisoEtapa3', camposFaltantes);
        return false;
    }

    return true;
}

// Limpa destaque vermelho e aviso ao digitar/alterar qualquer campo
[
    { container: DivEtapa1, avisoId: 'AvisoEtapa1' },
    { container: DivEtapa2, avisoId: 'AvisoEtapa2' },
    { container: FormFormulario2, avisoId: 'AvisoEtapa3' }
].forEach(({ container, avisoId }) => {
    if (!container) return;
    const aoAlterar = (e) => {
        if (e.target.classList.contains('campo-pendente')) {
            e.target.classList.remove('campo-pendente');
        }
        const restantes = container.querySelectorAll('.campo-pendente');
        if (restantes.length === 0) {
            const aviso = document.getElementById(avisoId);
            if (aviso) aviso.style.display = 'none';
        }
    };
    container.addEventListener('input', aoAlterar);
    container.addEventListener('change', aoAlterar);
});

if (FormFormulario1) {
    FormFormulario1.addEventListener('submit', (e) => e.preventDefault());
}
if (FormFormulario2) {
    FormFormulario2.addEventListener('submit', (e) => e.preventDefault());
}

BtnSumit.addEventListener('click', (event) => {
    event.preventDefault();
    if (!validarEtapa1()) return;
    dados();
    esconderDivEtapa1();
    atualizarEtapa(2);
    document.getElementById('NavInicial').scrollIntoView({behavior: 'smooth'});
});

BtnSubmit.addEventListener('click', (event) => {
    event.preventDefault();
    if (!validarEtapa2()) return;
    esconderDivEtapa2();
    atualizarEtapa(3);
    document.getElementById('NavInicial').scrollIntoView({behavior: 'smooth'});
});
BtnSubmit3.addEventListener('click', (event) => {
    event.preventDefault();
    if (!validarEtapa3()) return;
    esconderFormFormulario2();
    MostrarBtn();
    atualizarEtapa(4);
    document.getElementById('NavInicial').scrollIntoView({behavior: 'smooth'});
});
if (BtnImprimir) {
    BtnImprimir.addEventListener('click', (event) => {
        event.preventDefault();
        prepararImpressao();
        MostrarBtn();
    });
}

if (BtnSalvarPdf) {
    BtnSalvarPdf.addEventListener('click', (event) => {
        event.preventDefault();
        salvarCurriculoPDF();
    });
}

//-----------------Volta para pagina inicial-----------------//
BtnFinalizar.addEventListener('click', (event) => {
    location.reload();  
});


function dados(){
    if(InputGithub.style.display === 'block' && InputLinkedIn.style.display === 'block'){
        GithubCv.style.display = 'block';
        LinkedInCv.style.display = 'block';
    } else if(InputGithub.style.display === 'block' && InputLinkedIn.style.display === 'none'){
        GithubCv.style.display = 'block';
        LinkedInCv.style.display = 'none';
    } else if(InputGithub.style.display === 'none' && InputLinkedIn.style.display === 'block'){
        GithubCv.style.display = 'none';
        LinkedInCv.style.display = 'block';
    } else{
        GithubCv.style.display = 'none';
        LinkedInCv.style.display = 'none';
    }
}

function mostrarInput(){  
    if(github.checked){
        InputGithub.style.display = 'block';
        A4Social.style.display = 'block';
    }   else{   
        InputGithub.style.display = 'none';
    } if(linkedin.checked){
        InputLinkedIn.style.display = 'block';
        A4Social.style.display = 'block';
    }     else{
        InputLinkedIn.style.display = 'none';
    }if(todas.checked){
        A4Social.style.display = 'block';
        InputGithub.style.display = 'block';
        InputLinkedIn.style.display = 'block';
    }
};
function esconderDivEtapa1(){
    FormFormulario1.style.display = 'flex';
    DivEtapa1.style.display = 'none';
    DivEtapa2.style.display = 'flex';
    BtnSumit.style.display = 'none';
    DivEtapa2.style.flexDirection = 'column';
};
function esconderDivEtapa2(){
    FormFormulario1.style.display = 'none';
    FormFormulario2.style.display = 'flex';
    BtnSubmit3.style.display = 'block';
    FormFormulario2.style.flexDirection = 'column'
};
function esconderFormFormulario2(){
    FormFormulario2.style.display = 'none';
    BtnSubmit3.style.display = 'none';
    BtnImprimir.style.display = 'block';
    if (BtnSalvarPdf) BtnSalvarPdf.style.display = 'block';
};

function obterTextoSemRemover(el) {
    if (!el) return '';
    const clone = el.cloneNode(true);
    clone.querySelectorAll('.btn-remover-item').forEach((btn) => btn.remove());
    return clone.textContent.replace(/\u00A0/g, ' ').trim();
}

function obterElementosParaOcultarNoCurriculo() {
    const section = document.getElementById('SectionCurriculo');
    if (!section) return [];

    const ocultar = [];

    const fotoContainer = document.getElementById('FotoCvContainer');
    const fotoImg = document.getElementById('FotoCv');
    const fotoSrc = fotoImg ? (fotoImg.getAttribute('src') || '').trim() : '';
    const temFoto = Boolean(IncluirFoto && IncluirFoto.checked && fotoSrc !== '');
    if (fotoContainer && !temFoto) ocultar.push(fotoContainer);

    const nomeEl = document.getElementById('NomeCv');
    const cidadeEl = document.getElementById('CidadeCv');
    const emailEl = document.getElementById('EmailCv');
    const whatsappEl = document.getElementById('WhatsappCv');
    const githubEl = document.getElementById('GithubCv');
    const linkedinEl = document.getElementById('LinkedInCv');

    const camposHeader = [nomeEl, cidadeEl, emailEl, whatsappEl, githubEl, linkedinEl];
    let temHeaderTexto = false;
    camposHeader.forEach((el) => {
        if (!el) return;
        const visivel = el.style.display !== 'none';
        const texto = obterTextoSemRemover(el);
        if (!visivel || texto === '') {
            ocultar.push(el);
        } else {
            temHeaderTexto = true;
        }
    });

    const h2Obj = document.getElementById('H2ObjetivoCv');
    const objEl = document.getElementById('ObjetivoCv');
    const temObj = objEl && objEl.style.display !== 'none' && obterTextoSemRemover(objEl) !== '';
    if (!temObj) {
        if (h2Obj) ocultar.push(h2Obj);
        if (objEl) ocultar.push(objEl);
    }

    const h2Form = document.getElementById('H2FormacaoCv');
    const emEl = document.getElementById('EnsinoMedioCv');
    const listaFormEl = document.getElementById('ListaFormacao');
    const temEm = emEl && emEl.style.display !== 'none' && obterTextoSemRemover(emEl) !== '';
    const temListaForm = listaFormEl && obterTextoSemRemover(listaFormEl) !== '';
    if (!temEm && emEl) ocultar.push(emEl);
    if (!temListaForm && listaFormEl) ocultar.push(listaFormEl);
    if (!temEm && !temListaForm && h2Form) ocultar.push(h2Form);

    const h2Exp = document.getElementById('H2ExperienciaCv');
    const listaExpEl = document.getElementById('ListaCargoCv');
    const temExp = listaExpEl && obterTextoSemRemover(listaExpEl) !== '';
    if (!temExp) {
        if (h2Exp) ocultar.push(h2Exp);
        if (listaExpEl) ocultar.push(listaExpEl);
    }

    const h2Hab = document.getElementById('H2Habilidades');
    const habEl = document.getElementById('HabilidadesCv');
    const cnhEl = document.getElementById('HabilitaçãoCv');
    const temHab = habEl && obterTextoSemRemover(habEl) !== '';
    const temCnh = cnhEl && cnhEl.style.display !== 'none' && obterTextoSemRemover(cnhEl) !== '';
    if (!temHab && habEl) ocultar.push(habEl);
    if (!temCnh && cnhEl) ocultar.push(cnhEl);
    if (!temHab && !temCnh && h2Hab) ocultar.push(h2Hab);

    const h2Info = document.getElementById('Informacoes');
    const infoEl = document.getElementById('InformaçõesAdicionaisCv');
    const temInfo = infoEl && obterTextoSemRemover(infoEl) !== '';
    if (!temInfo) {
        if (h2Info) ocultar.push(h2Info);
        if (infoEl) ocultar.push(infoEl);
    }

    const hr = section.querySelector('.LinhaHorizontal');
    const temBody = Boolean(temObj || temEm || temListaForm || temExp || temHab || temCnh || temInfo);
    const temHeader = Boolean(temFoto || temHeaderTexto);
    if (hr && (!temHeader || !temBody)) {
        ocultar.push(hr);
    }

    return ocultar;
}

function aplicarOcultacaoImpressao() {
    document.querySelectorAll('.oculto-impressao').forEach((el) => {
        el.classList.remove('oculto-impressao');
    });
    obterElementosParaOcultarNoCurriculo().forEach((el) => {
        el.classList.add('oculto-impressao');
    });
}

let imprimindoPeloBotao = false;

window.addEventListener('beforeprint', () => {
    aplicarOcultacaoImpressao();
});

window.addEventListener('afterprint', restaurarAposImpressao);

function restaurarAposImpressao() {
    document.querySelectorAll('.oculto-impressao').forEach((el) => {
        el.classList.remove('oculto-impressao');
    });
    if (imprimindoPeloBotao) {
        BtnImprimir.style.display = "block";
        if (BtnSalvarPdf) BtnSalvarPdf.style.display = "block";
        BtnPrintVoltar.style.display = "block";
        BtnFinalizar.style.display = "block";
        imprimindoPeloBotao = false;
    }
}

function prepararImpressao() {
    // Esconde botões e seções vazias para imprimir somente o conteúdo digitado
    imprimindoPeloBotao = true;
    BtnImprimir.style.display = "none";
    if (BtnSalvarPdf) BtnSalvarPdf.style.display = "none";
    BtnPrintVoltar.style.display = "none";
    BtnFinalizar.style.display = "none";
    aplicarOcultacaoImpressao();

    // Abre a janela de impressão
    window.print();
    
    // Reexibe os botões e restaura visualização após fechar o diálogo
    restaurarAposImpressao();
}

function construirNomeArquivoPdf() {
    const nomeEl = document.getElementById('NomeCv');
    const nome = nomeEl ? obterTextoSemRemover(nomeEl) : '';
    if (!nome) return 'Curriculo.pdf';
    const slug = nome
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-zA-Z0-9]+/g, '_')
        .replace(/^_+|_+$/g, '');
    return slug ? `Curriculo_${slug}.pdf` : 'Curriculo.pdf';
}

function extrairLinhasLimpas(el) {
    if (!el) return '';
    const clone = el.cloneNode(true);
    clone.querySelectorAll('.btn-remover-item').forEach((btn) => btn.remove());
    clone.querySelectorAll('br').forEach((br) => br.replaceWith('\n'));
    return clone.textContent
        .replace(/\u00A0/g, ' ')
        .split(/\r?\n/)
        .map((linha) => linha.replace(/\s+/g, ' ').trim())
        .filter((linha) => linha !== '')
        .join('\n');
}

function elementoEhNegrito(node, boldAtual) {
    if (!node || node.nodeType !== 1) return boldAtual;
    const tag = node.tagName.toUpperCase();
    if (tag === 'STRONG' || tag === 'B' || /^H[1-6]$/.test(tag)) {
        return true;
    }
    const inlineWeight = (node.style && node.style.fontWeight) ? node.style.fontWeight.toString().toLowerCase() : '';
    if (inlineWeight) {
        if (inlineWeight === 'bold' || inlineWeight === 'bolder' || parseInt(inlineWeight, 10) >= 600) {
            return true;
        }
        if (inlineWeight === 'normal' || inlineWeight === 'lighter' || (parseInt(inlineWeight, 10) > 0 && parseInt(inlineWeight, 10) < 600)) {
            return false;
        }
    }
    if (typeof window !== 'undefined' && typeof window.getComputedStyle === 'function' && node.isConnected) {
        try {
            const compWeight = window.getComputedStyle(node).fontWeight;
            if (compWeight === 'bold' || parseInt(compWeight, 10) >= 600) {
                return true;
            }
        } catch (e) {}
    }
    return boldAtual;
}

function extrairLinhasComEstilo(el, boldInicial = false) {
    if (!el) return [];
    const linhas = [[]];
    const tagsBloco = new Set(['DIV', 'P', 'UL', 'OL', 'LI', 'H1', 'H2', 'H3', 'H4', 'H5', 'H6']);

    function adicionarQuebraLinha() {
        if (linhas[linhas.length - 1].length > 0) {
            linhas.push([]);
        }
    }

    function adicionarTexto(texto, bold) {
        const limpo = texto.replace(/\u00A0/g, ' ').replace(/\s+/g, ' ');
        if (!limpo) return;
        const linhaAtual = linhas[linhas.length - 1];
        if (linhaAtual.length === 0 && limpo.trim() === '') return;
        if (linhaAtual.length > 0 && linhaAtual[linhaAtual.length - 1].bold === bold) {
            linhaAtual[linhaAtual.length - 1].text += limpo;
        } else {
            linhaAtual.push({ text: limpo, bold });
        }
    }

    function percorrer(node, boldHeranca, isRoot = false) {
        if (!node) return;
        if (node.nodeType === 3) {
            adicionarTexto(node.nodeValue || '', boldHeranca);
            return;
        }
        if (node.nodeType !== 1) return;

        if (node.classList && node.classList.contains('btn-remover-item')) {
            return;
        }

        const tag = node.tagName.toUpperCase();
        if (tag === 'BR') {
            adicionarQuebraLinha();
            return;
        }

        const ehBloco = !isRoot && tagsBloco.has(tag);
        if (ehBloco) {
            adicionarQuebraLinha();
        }

        const boldAtual = elementoEhNegrito(node, boldHeranca);
        Array.from(node.childNodes).forEach((filho) => {
            percorrer(filho, boldAtual, false);
        });

        if (ehBloco) {
            adicionarQuebraLinha();
        }
    }

    percorrer(el, boldInicial, true);

    return linhas
        .map((linha) => {
            const normalizada = [];
            linha.forEach((seg) => {
                if (!seg.text) return;
                normalizada.push({ text: seg.text, bold: Boolean(seg.bold) });
            });
            if (normalizada.length > 0) {
                normalizada[0].text = normalizada[0].text.replace(/^\s+/, '');
                normalizada[normalizada.length - 1].text = normalizada[normalizada.length - 1].text.replace(/\s+$/, '');
            }
            return normalizada.filter((s) => s.text !== '');
        })
        .filter((linha) => linha.length > 0);
}

function extrairListaItensComEstilo(containerEl) {
    if (!containerEl) return [];
    const uls = containerEl.querySelectorAll('ul');
    const itens = [];
    if (uls.length > 0) {
        uls.forEach((ul) => {
            const linhas = extrairLinhasComEstilo(ul, false);
            if (linhas.length > 0) itens.push(linhas);
        });
    } else {
        const linhas = extrairLinhasComEstilo(containerEl, false);
        if (linhas.length > 0) itens.push(linhas);
    }
    return itens;
}

function extrairDadosCurriculoParaPdf() {
    const fotoImg = document.getElementById('FotoCv');
    const fotoSrcAttr = fotoImg ? (fotoImg.getAttribute('src') || '').trim() : '';
    const fotoSrcProp = (fotoImg && fotoImg.src && !fotoImg.src.endsWith('.html') && fotoImg.src !== window.location.href) ? fotoImg.src.trim() : '';
    const fotoStorage = localStorage.getItem('kelcv_foto_base64') || '';
    const fotoSrc = fotoSrcAttr || fotoSrcProp || fotoStorage;
    const fotoHabilitada = Boolean(
        IncluirFoto && IncluirFoto.checked &&
        (!FotoCvContainer || FotoCvContainer.style.display !== 'none')
    );
    const temFoto = Boolean(fotoHabilitada && fotoSrc);
    let fotoAlinhamento = 'esquerda';
    if (CvHeader) {
        if (CvHeader.classList.contains('alinhamento-centro')) fotoAlinhamento = 'centro';
        else if (CvHeader.classList.contains('alinhamento-direita')) fotoAlinhamento = 'direita';
    }

    const nomeEl = document.getElementById('NomeCv');
    const nomeLinhas = nomeEl ? extrairLinhasComEstilo(nomeEl, true) : [];
    const nomeTexto = nomeEl ? extrairLinhasLimpas(nomeEl) : '';

    const contatos = [];
    ['CidadeCv', 'EmailCv', 'WhatsappCv', 'GithubCv', 'LinkedInCv'].forEach((id) => {
        const el = document.getElementById(id);
        if (!el || el.style.display === 'none') return;
        const linhas = extrairLinhasComEstilo(el, false);
        if (linhas.length > 0) contatos.push(linhas);
    });

    const secoes = [];

    const objEl = document.getElementById('ObjetivoCv');
    if (objEl && objEl.style.display !== 'none') {
        const objLinhas = extrairLinhasComEstilo(objEl, false);
        if (objLinhas.length > 0) {
            secoes.push({ titulo: 'Objetivos', itens: [objLinhas] });
        }
    }

    const itensFormacao = [];
    const emEl = document.getElementById('EnsinoMedioCv');
    if (emEl && emEl.style.display !== 'none') {
        const emLinhas = extrairLinhasComEstilo(emEl, false);
        if (emLinhas.length > 0) itensFormacao.push(emLinhas);
    }
    extrairListaItensComEstilo(document.getElementById('ListaFormacao')).forEach((item) => {
        itensFormacao.push(item);
    });
    if (itensFormacao.length > 0) {
        secoes.push({ titulo: 'Formação', itens: itensFormacao });
    }

    const itensExp = extrairListaItensComEstilo(document.getElementById('ListaCargoCv'));
    if (itensExp.length > 0) {
        secoes.push({ titulo: 'Experiência Profissional', itens: itensExp });
    }

    const itensHab = [];
    extrairListaItensComEstilo(document.getElementById('HabilidadesCv')).forEach((item) => {
        itensHab.push(item);
    });
    const cnhEl = document.getElementById('HabilitaçãoCv');
    if (cnhEl && cnhEl.style.display !== 'none') {
        const cnhLinhas = extrairLinhasComEstilo(cnhEl, false);
        if (cnhLinhas.length > 0) itensHab.push(cnhLinhas);
    }
    if (itensHab.length > 0) {
        secoes.push({ titulo: 'Habilidades Técnicas', itens: itensHab });
    }

    const itensInfo = extrairListaItensComEstilo(document.getElementById('InformaçõesAdicionaisCv'));
    if (itensInfo.length > 0) {
        secoes.push({ titulo: 'Informações Adicionais', itens: itensInfo });
    }

    return {
        foto: temFoto ? { src: fotoSrc, alinhamento: fotoAlinhamento, imgEl: fotoImg } : null,
        nome: nomeTexto,
        nomeLinhas,
        contatos,
        secoes
    };
}

function renderizarFotoCircularNoCanvas(imgEl, tamanho = 300) {
    const canvas = document.createElement('canvas');
    canvas.width = tamanho;
    canvas.height = tamanho;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, tamanho, tamanho);

    const iw = imgEl.naturalWidth || imgEl.width;
    const ih = imgEl.naturalHeight || imgEl.height;
    if (!iw || !ih) return null;

    // Recorte quadrado central (equivalente a object-fit: cover)
    const lado = Math.min(iw, ih);
    const sx = (iw - lado) / 2;
    const sy = (ih - lado) / 2;
    const margemBorda = 5;

    ctx.save();
    ctx.beginPath();
    ctx.arc(tamanho / 2, tamanho / 2, tamanho / 2 - margemBorda, 0, Math.PI * 2);
    ctx.closePath();
    ctx.clip();
    ctx.drawImage(imgEl, sx, sy, lado, lado, margemBorda, margemBorda, tamanho - margemBorda * 2, tamanho - margemBorda * 2);
    ctx.restore();

    // Borda circular igual ao currículo (#0F4C5C)
    ctx.beginPath();
    ctx.arc(tamanho / 2, tamanho / 2, tamanho / 2 - margemBorda, 0, Math.PI * 2);
    ctx.lineWidth = 7.5;
    ctx.strokeStyle = '#0F4C5C';
    ctx.stroke();

    return {
        dataUrl: canvas.toDataURL('image/jpeg', 0.92),
        width: tamanho,
        height: tamanho
    };
}

function prepararFotoCircularParaPdf(fotoInfo) {
    return new Promise((resolve) => {
        if (!fotoInfo || !fotoInfo.src) {
            resolve(null);
            return;
        }

        if (fotoInfo.imgEl && fotoInfo.imgEl.complete && fotoInfo.imgEl.naturalWidth > 0) {
            const res = renderizarFotoCircularNoCanvas(fotoInfo.imgEl, 300);
            if (res) {
                resolve({ ...fotoInfo, src: res.dataUrl, width: res.width, height: res.height });
                return;
            }
        }

        const img = new Image();
        img.onload = () => {
            const res = renderizarFotoCircularNoCanvas(img, 300);
            if (res) {
                resolve({ ...fotoInfo, src: res.dataUrl, width: res.width, height: res.height });
            } else {
                resolve(fotoInfo);
            }
        };
        img.onerror = () => resolve(fotoInfo);
        img.src = fotoInfo.src;
    });
}

function codificarWinAnsi(texto) {
    const mapaExtra = {
        0x20AC: 0x80, 0x201A: 0x82, 0x0192: 0x83, 0x201E: 0x84,
        0x2026: 0x85, 0x2020: 0x86, 0x2021: 0x87, 0x02C6: 0x88,
        0x2030: 0x89, 0x0160: 0x8A, 0x2039: 0x8B, 0x0152: 0x8C,
        0x017D: 0x8E, 0x2018: 0x91, 0x2019: 0x92, 0x201C: 0x93,
        0x201D: 0x94, 0x2022: 0x95, 0x2013: 0x96, 0x2014: 0x97,
        0x02DC: 0x98, 0x2122: 0x99, 0x0161: 0x9A, 0x203A: 0x9B,
        0x0153: 0x9C, 0x017E: 0x9E, 0x0178: 0x9F
    };
    const bytes = [];
    for (let i = 0; i < texto.length; i++) {
        const code = texto.charCodeAt(i);
        let b = 0x3F;
        if (code <= 0xFF) {
            b = code;
        } else if (mapaExtra[code] !== undefined) {
            b = mapaExtra[code];
        }
        if (b === 0x5C || b === 0x28 || b === 0x29) {
            bytes.push(0x5C, b);
        } else if (b >= 0x20) {
            bytes.push(b);
        }
    }
    return bytes;
}

function quebrarSegmentosEmLinhas(segmentos, larguraMax, medirTextoFn) {
    const tokens = [];
    segmentos.forEach((seg) => {
        const partes = seg.text.split(/(\s+)/);
        partes.forEach((parte) => {
            if (parte === '') return;
            tokens.push({
                text: parte,
                bold: seg.bold,
                isSpace: /^\s+$/.test(parte)
            });
        });
    });

    const linhas = [];
    let linhaAtual = [];
    let larguraAtual = 0;

    function fecharLinha() {
        while (linhaAtual.length > 0 && /^\s+$/.test(linhaAtual[linhaAtual.length - 1].text)) {
            linhaAtual.pop();
        }
        if (linhaAtual.length > 0) {
            const compactada = [];
            linhaAtual.forEach((seg) => {
                if (compactada.length > 0 && compactada[compactada.length - 1].bold === seg.bold) {
                    compactada[compactada.length - 1].text += seg.text;
                } else {
                    compactada.push({ text: seg.text, bold: seg.bold });
                }
            });
            linhas.push(compactada);
        }
        linhaAtual = [];
        larguraAtual = 0;
    }

    tokens.forEach((tok) => {
        if (tok.isSpace && linhaAtual.length === 0) return;
        const w = medirTextoFn(tok.text, tok.bold);
        if (linhaAtual.length > 0 && !tok.isSpace && larguraAtual + w > larguraMax) {
            fecharLinha();
            if (w > larguraMax) {
                // Quebra palavra muito longa em caracteres
                let trecho = '';
                for (let i = 0; i < tok.text.length; i++) {
                    const ch = tok.text[i];
                    const wTrecho = medirTextoFn(trecho + ch, tok.bold);
                    if (trecho && wTrecho > larguraMax) {
                        linhas.push([{ text: trecho, bold: tok.bold }]);
                        trecho = ch;
                    } else {
                        trecho += ch;
                    }
                }
                if (trecho) {
                    linhaAtual.push({ text: trecho, bold: tok.bold });
                    larguraAtual = medirTextoFn(trecho, tok.bold);
                }
                return;
            }
        }
        linhaAtual.push({ text: tok.text, bold: tok.bold });
        larguraAtual += w;
    });

    fecharLinha();
    return linhas;
}

function gerarPdfComJsPdf(dadosCv, nomeArquivo) {
    const JsPdfCtor = (window.jspdf && window.jspdf.jsPDF) || window.jsPDF;
    if (!JsPdfCtor) return false;

    const doc = new JsPdfCtor({ unit: 'mm', format: 'a4', orientation: 'portrait' });
    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();
    const margin = 18;
    const maxTextWidth = pageWidth - margin * 2;
    let y = margin;

    function verificarQuebra(alturaNecessaria) {
        if (y + alturaNecessaria > pageHeight - margin) {
            doc.addPage();
            y = margin;
        }
    }

    function medirSegmento(texto, isBold, fontSize) {
        doc.setFont('helvetica', isBold ? 'bold' : 'normal');
        doc.setFontSize(fontSize);
        return doc.getTextWidth(texto);
    }

    function escreverLinhasSegmentadas(linhasOrigem, fontSize, xPos, larguraMax, alinhamento = 'left') {
        doc.setTextColor(0, 0, 0);
        const lineHeight = fontSize * 0.46;

        linhasOrigem.forEach((segmentosLinha) => {
            const linhasQuebradas = quebrarSegmentosEmLinhas(
                segmentosLinha,
                larguraMax,
                (txt, bold) => medirSegmento(txt, bold, fontSize)
            );

            linhasQuebradas.forEach((segs) => {
                verificarQuebra(lineHeight + 1);

                let larguraTotal = 0;
                segs.forEach((seg) => {
                    larguraTotal += medirSegmento(seg.text, seg.bold, fontSize);
                });

                let cursorX = xPos;
                if (alinhamento === 'center') {
                    cursorX = xPos - larguraTotal / 2;
                } else if (alinhamento === 'right') {
                    cursorX = xPos - larguraTotal;
                }

                segs.forEach((seg) => {
                    doc.setFont('helvetica', seg.bold ? 'bold' : 'normal');
                    doc.setFontSize(fontSize);
                    doc.text(seg.text, cursorX, y);
                    cursorX += doc.getTextWidth(seg.text);
                });

                y += lineHeight;
            });
        });
    }

    const temHeaderTexto = Boolean(dadosCv.nomeLinhas.length > 0 || dadosCv.contatos.length > 0);
    const temBody = dadosCv.secoes.length > 0;

    if (dadosCv.foto) {
        const imgSize = 26;
        const imgFormat = dadosCv.foto.src.startsWith('data:image/png') ? 'PNG' : 'JPEG';
        if (dadosCv.foto.alinhamento === 'centro') {
            try {
                doc.addImage(dadosCv.foto.src, imgFormat, (pageWidth - imgSize) / 2, y, imgSize, imgSize);
                y += imgSize + 5;
            } catch (e) {}
            if (dadosCv.nomeLinhas.length > 0) {
                escreverLinhasSegmentadas(dadosCv.nomeLinhas, 17, pageWidth / 2, maxTextWidth, 'center');
                y += 1.5;
            }
            dadosCv.contatos.forEach((contatoLinhas) => {
                escreverLinhasSegmentadas(contatoLinhas, 10.5, pageWidth / 2, maxTextWidth, 'center');
                y += 0.8;
            });
        } else if (dadosCv.foto.alinhamento === 'direita') {
            const startY = y;
            try {
                doc.addImage(dadosCv.foto.src, imgFormat, pageWidth - margin - imgSize, startY, imgSize, imgSize);
            } catch (e) {}
            const textoLargura = maxTextWidth - imgSize - 6;
            const xRight = pageWidth - margin - imgSize - 6;
            if (dadosCv.nomeLinhas.length > 0) {
                escreverLinhasSegmentadas(dadosCv.nomeLinhas, 17, xRight, textoLargura, 'right');
                y += 1.5;
            }
            dadosCv.contatos.forEach((contatoLinhas) => {
                escreverLinhasSegmentadas(contatoLinhas, 10.5, xRight, textoLargura, 'right');
                y += 0.8;
            });
            y = Math.max(y, startY + imgSize + 3);
        } else {
            const startY = y;
            try {
                doc.addImage(dadosCv.foto.src, imgFormat, margin, startY, imgSize, imgSize);
            } catch (e) {}
            const xLeft = margin + imgSize + 6;
            const textoLargura = maxTextWidth - imgSize - 6;
            if (dadosCv.nomeLinhas.length > 0) {
                escreverLinhasSegmentadas(dadosCv.nomeLinhas, 17, xLeft, textoLargura, 'left');
                y += 1.5;
            }
            dadosCv.contatos.forEach((contatoLinhas) => {
                escreverLinhasSegmentadas(contatoLinhas, 10.5, xLeft, textoLargura, 'left');
                y += 0.8;
            });
            y = Math.max(y, startY + imgSize + 3);
        }
    } else if (temHeaderTexto) {
        if (dadosCv.nomeLinhas.length > 0) {
            escreverLinhasSegmentadas(dadosCv.nomeLinhas, 17, margin, maxTextWidth, 'left');
            y += 1.5;
        }
        dadosCv.contatos.forEach((contatoLinhas) => {
            escreverLinhasSegmentadas(contatoLinhas, 10.5, margin, maxTextWidth, 'left');
            y += 0.8;
        });
    }

    if ((temHeaderTexto || dadosCv.foto) && temBody) {
        y += 2;
        verificarQuebra(5);
        doc.setDrawColor(0, 0, 0);
        doc.setLineWidth(0.35);
        doc.line(margin, y, pageWidth - margin, y);
        y += 6;
    }

    dadosCv.secoes.forEach((secao, idxSecao) => {
        if (idxSecao > 0) y += 3;
        verificarQuebra(12);
        escreverLinhasSegmentadas([[{ text: secao.titulo, bold: true }]], 13, margin, maxTextWidth, 'left');
        y += 1.5;

        secao.itens.forEach((itemLinhas) => {
            escreverLinhasSegmentadas(itemLinhas, 10.5, margin, maxTextWidth, 'left');
            y += 2.2;
        });
    });

    doc.save(nomeArquivo);
    return true;
}

function gerarPdfNativoFallback(dadosCv, nomeArquivo) {
    const blocos = [];
    const temHeader = Boolean((dadosCv.nomeLinhas && dadosCv.nomeLinhas.length > 0) || dadosCv.contatos.length > 0);
    const temBody = dadosCv.secoes.length > 0;

    if (dadosCv.foto) {
        blocos.push({
            headerComFoto: true,
            foto: dadosCv.foto,
            nomeLinhas: dadosCv.nomeLinhas || [],
            contatos: dadosCv.contatos || []
        });
    } else {
        if (dadosCv.nomeLinhas && dadosCv.nomeLinhas.length > 0) {
            blocos.push({ linhas: dadosCv.nomeLinhas, size: 17, gapAfter: 5 });
        }
        dadosCv.contatos.forEach((contatoLinhas) => {
            blocos.push({ linhas: contatoLinhas, size: 11, gapAfter: 3 });
        });
    }

    if ((temHeader || dadosCv.foto) && temBody) {
        blocos.push({ hr: true });
    }

    dadosCv.secoes.forEach((secao, idx) => {
        blocos.push({
            linhas: [[{ text: secao.titulo, bold: true }]],
            size: 13,
            gapBefore: idx > 0 ? 8 : 2,
            gapAfter: 4
        });
        secao.itens.forEach((itemLinhas) => {
            blocos.push({ linhas: itemLinhas, size: 11, gapAfter: 6 });
        });
    });

    const pageW = 595.28;
    const pageH = 841.89;
    const marginX = 48;
    const marginTop = 52;
    const marginBottom = 50;
    const maxWidthPt = pageW - marginX * 2;
    let y = pageH - marginTop;
    const pagesOps = [{ ops: [], hasImage: false }];

    function novaPagina() {
        pagesOps.push({ ops: [], hasImage: false });
        y = pageH - marginTop;
    }

    function larguraAproxPt(texto, size, bold) {
        return texto.length * size * (bold ? 0.56 : 0.52);
    }

    function decodificarJpegDataUrl(dataUrl) {
        if (!dataUrl || !dataUrl.startsWith('data:image/jpeg;base64,')) return null;
        try {
            const b64 = dataUrl.split(',')[1];
            const binStr = atob(b64);
            let streamData = '';
            for (let i = 0; i < binStr.length; i++) {
                streamData += String.fromCharCode(binStr.charCodeAt(i) & 0xFF);
            }
            return streamData;
        } catch (e) {
            return null;
        }
    }

    function desenharLinhasBloco(linhasOrigem, size, xAnchor, larguraMax, alinhamento = 'left', gapAfter = 0) {
        const lineHeight = size * 1.4;
        linhasOrigem.forEach((segmentosLinha) => {
            const linhasQuebradas = quebrarSegmentosEmLinhas(
                segmentosLinha,
                larguraMax,
                (txt, bold) => larguraAproxPt(txt, size, bold)
            );

            linhasQuebradas.forEach((segs) => {
                if (y - lineHeight < marginBottom) novaPagina();
                let larguraTotal = 0;
                segs.forEach((seg) => {
                    larguraTotal += larguraAproxPt(seg.text, size, seg.bold);
                });

                let cursorX = xAnchor;
                if (alinhamento === 'center') {
                    cursorX = xAnchor - larguraTotal / 2;
                } else if (alinhamento === 'right') {
                    cursorX = xAnchor - larguraTotal;
                }

                segs.forEach((seg) => {
                    const fontRef = seg.bold ? '/F2' : '/F1';
                    const bytes = codificarWinAnsi(seg.text);
                    let escaped = '';
                    for (let i = 0; i < bytes.length; i++) {
                        escaped += String.fromCharCode(bytes[i]);
                    }
                    pagesOps[pagesOps.length - 1].ops.push(
                        `BT ${fontRef} ${size} Tf ${cursorX.toFixed(2)} ${y.toFixed(2)} Td (${escaped}) Tj ET`
                    );
                    cursorX += larguraAproxPt(seg.text, size, seg.bold);
                });
                y -= lineHeight;
            });
        });
        if (gapAfter) y -= gapAfter;
    }

    let jpegStreamData = null;
    let jpegW = 300;
    let jpegH = 300;

    blocos.forEach((bloco) => {
        if (bloco.headerComFoto) {
            const imgPt = 74; // ~26mm igual ao currículo e jsPDF
            const gapImgTexto = 16;
            const alinhamento = bloco.foto.alinhamento || 'esquerda';
            jpegStreamData = decodificarJpegDataUrl(bloco.foto.src);
            if (bloco.foto.width) jpegW = bloco.foto.width;
            if (bloco.foto.height) jpegH = bloco.foto.height;

            if (alinhamento === 'centro') {
                if (jpegStreamData) {
                    const imgX = (pageW - imgPt) / 2;
                    const imgBaseY = y - imgPt;
                    pagesOps[pagesOps.length - 1].ops.push(
                        `q ${imgPt.toFixed(2)} 0 0 ${imgPt.toFixed(2)} ${imgX.toFixed(2)} ${imgBaseY.toFixed(2)} cm /Im1 Do Q`
                    );
                    pagesOps[pagesOps.length - 1].hasImage = true;
                    y -= imgPt + 14;
                }
                if (bloco.nomeLinhas.length > 0) {
                    desenharLinhasBloco(bloco.nomeLinhas, 17, pageW / 2, maxWidthPt, 'center', 4);
                }
                bloco.contatos.forEach((cLinhas) => {
                    desenharLinhasBloco(cLinhas, 11, pageW / 2, maxWidthPt, 'center', 2);
                });
            } else if (alinhamento === 'direita') {
                const startY = y;
                if (jpegStreamData) {
                    const imgX = pageW - marginX - imgPt;
                    const imgBaseY = startY - imgPt;
                    pagesOps[pagesOps.length - 1].ops.push(
                        `q ${imgPt.toFixed(2)} 0 0 ${imgPt.toFixed(2)} ${imgX.toFixed(2)} ${imgBaseY.toFixed(2)} cm /Im1 Do Q`
                    );
                    pagesOps[pagesOps.length - 1].hasImage = true;
                }
                const textoLargura = maxWidthPt - imgPt - gapImgTexto;
                const xRight = pageW - marginX - imgPt - gapImgTexto;
                y -= 10;
                if (bloco.nomeLinhas.length > 0) {
                    desenharLinhasBloco(bloco.nomeLinhas, 17, xRight, textoLargura, 'right', 4);
                }
                bloco.contatos.forEach((cLinhas) => {
                    desenharLinhasBloco(cLinhas, 11, xRight, textoLargura, 'right', 2);
                });
                y = Math.min(y, startY - imgPt - 8);
            } else {
                const startY = y;
                if (jpegStreamData) {
                    const imgX = marginX;
                    const imgBaseY = startY - imgPt;
                    pagesOps[pagesOps.length - 1].ops.push(
                        `q ${imgPt.toFixed(2)} 0 0 ${imgPt.toFixed(2)} ${imgX.toFixed(2)} ${imgBaseY.toFixed(2)} cm /Im1 Do Q`
                    );
                    pagesOps[pagesOps.length - 1].hasImage = true;
                }
                const xLeft = marginX + imgPt + gapImgTexto;
                const textoLargura = maxWidthPt - imgPt - gapImgTexto;
                y -= 10;
                if (bloco.nomeLinhas.length > 0) {
                    desenharLinhasBloco(bloco.nomeLinhas, 17, xLeft, textoLargura, 'left', 4);
                }
                bloco.contatos.forEach((cLinhas) => {
                    desenharLinhasBloco(cLinhas, 11, xLeft, textoLargura, 'left', 2);
                });
                y = Math.min(y, startY - imgPt - 8);
            }
            return;
        }

        if (bloco.hr) {
            if (y < marginBottom + 16) novaPagina();
            y -= 6;
            pagesOps[pagesOps.length - 1].ops.push(
                `0.8 w ${marginX} ${y.toFixed(2)} m ${(pageW - marginX).toFixed(2)} ${y.toFixed(2)} l S`
            );
            y -= 14;
            return;
        }
        if (bloco.gapBefore) y -= bloco.gapBefore;
        desenharLinhasBloco(bloco.linhas, bloco.size, marginX, maxWidthPt, 'left', bloco.gapAfter || 0);
    });

    const objetos = [];
    objetos.push('1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj');
    const pageIds = [];
    const font1Id = 3;
    const font2Id = 4;
    objetos.push(`${font1Id} 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >> endobj`);
    objetos.push(`${font2Id} 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >> endobj`);

    let objId = 5;
    let imgObjId = null;
    const extraObjs = [];

    if (jpegStreamData) {
        imgObjId = objId++;
        extraObjs.push(
            `${imgObjId} 0 obj << /Type /XObject /Subtype /Image /Width ${jpegW} /Height ${jpegH} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpegStreamData.length} >> stream\n${jpegStreamData}\nendstream endobj`
        );
    }

    pagesOps.forEach((pageInfo) => {
        const streamStr = pageInfo.ops.join('\n');
        const contentId = objId++;
        const pageId = objId++;
        pageIds.push(`${pageId} 0 R`);
        const xObjectEntry = (pageInfo.hasImage && imgObjId) ? ` /XObject << /Im1 ${imgObjId} 0 R >>` : '';
        extraObjs.push(`${contentId} 0 obj << /Length ${streamStr.length} >> stream\n${streamStr}\nendstream endobj`);
        extraObjs.push(
            `${pageId} 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageW} ${pageH}] /Resources << /Font << /F1 ${font1Id} 0 R /F2 ${font2Id} 0 R >>${xObjectEntry} >> >> /Contents ${contentId} 0 R >> endobj`
        );
    });

    objetos.splice(1, 0, `2 0 obj << /Type /Pages /Kids [${pageIds.join(' ')}] /Count ${pageIds.length} >> endobj`);
    const todosObjetos = objetos.concat(extraObjs);

    const chunks = ['%PDF-1.4\n'];
    const offsets = [0];
    let pos = chunks[0].length;

    todosObjetos.forEach((obj) => {
        offsets.push(pos);
        const linha = obj + '\n';
        chunks.push(linha);
        pos += linha.length;
    });

    const xrefPos = pos;
    chunks.push(`xref\n0 ${todosObjetos.length + 1}\n0000000000 65535 f \n`);
    for (let i = 1; i < offsets.length; i++) {
        chunks.push(`${String(offsets[i]).padStart(10, '0')} 00000 n \n`);
    }
    chunks.push(`trailer << /Size ${todosObjetos.length + 1} /Root 1 0 R >>\nstartxref\n${xrefPos}\n%%EOF`);

    const pdfStr = chunks.join('');
    const uint8 = new Uint8Array(pdfStr.length);
    for (let i = 0; i < pdfStr.length; i++) {
        uint8[i] = pdfStr.charCodeAt(i) & 0xFF;
    }

    const blob = new Blob([uint8], { type: 'application/pdf' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = nomeArquivo;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
}

async function salvarCurriculoPDF() {
    const dadosCv = extrairDadosCurriculoParaPdf();
    const temConteudo = Boolean(
        dadosCv.foto ||
        dadosCv.nomeLinhas.length > 0 ||
        dadosCv.contatos.length > 0 ||
        dadosCv.secoes.length > 0
    );

    if (!temConteudo) {
        alert('Adicione pelo menos uma informação no currículo antes de salvar o PDF.');
        return;
    }

    const nomeArquivo = construirNomeArquivoPdf();

    if (BtnSalvarPdf) {
        BtnSalvarPdf.disabled = true;
        BtnSalvarPdf.innerText = 'Salvando PDF...';
    }

    try {
        if (dadosCv.foto) {
            dadosCv.foto = await prepararFotoCircularParaPdf(dadosCv.foto);
        }
        const salvouComJsPdf = gerarPdfComJsPdf(dadosCv, nomeArquivo);
        if (!salvouComJsPdf) {
            gerarPdfNativoFallback(dadosCv, nomeArquivo);
        }
    } catch (e) {
        gerarPdfNativoFallback(dadosCv, nomeArquivo);
    } finally {
        if (BtnSalvarPdf) {
            BtnSalvarPdf.disabled = false;
            BtnSalvarPdf.innerText = 'Salvar Currículo';
        }
    }
}

function MostrarBtn(){
    if(BtnImprimir.style.display === 'block'){
        if (BtnSalvarPdf) BtnSalvarPdf.style.display = "block";
        BtnPrintVoltar.style.display = "block";
        Voltar.style.display = "block";
        BtnFinalizar.style.display = "block";
    } else{
        if (BtnSalvarPdf) BtnSalvarPdf.style.display = "none";
        BtnPrintVoltar.style.display = "none";
        BtnFinalizar.style.display = "none";
        Voltar.style.display = "none";
    }
};
function voltarDiv1() {
    limparAvisoEtapa('AvisoEtapa2', DivEtapa2);
    DivEtapa1.style.display = 'flex';
    DivEtapa2.style.display = 'none';
    BtnSumit.style.display = 'block';
    DivEtapa1.style.flexDirection = 'column';
    atualizarEtapa(1);
}

function voltarDiv2() {
    limparAvisoEtapa('AvisoEtapa3', FormFormulario2);
    FormFormulario1.style.display = 'flex';
    FormFormulario2.style.display = 'none';
    BtnSubmit3.style.display = 'none';
    DivEtapa2.style.flexDirection = 'column';
    atualizarEtapa(2);
}
function voltarDiv3() {
    FormFormulario2.style.display = 'flex';
    BtnSubmit3.style.display = 'block';
    BtnImprimir.style.display = 'none';
    if (BtnSalvarPdf) BtnSalvarPdf.style.display = 'none';
    FormFormulario2.style.flexDirection = 'column';
    BtnPrintVoltar.style.display = "none";
    BtnFinalizar.style.display = "none";
    atualizarEtapa(3);
}

// Menu hamburger responsivo
const menuToggle = document.querySelector('.menu-toggle');
const ulInicial = document.querySelector('.ULInicial');

if (menuToggle && ulInicial) {
  menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('active');
    ulInicial.classList.toggle('active');
  });
  
  // Fecha o menu ao clicar em um link
  document.querySelectorAll('.LinkInicio').forEach(link => {
    link.addEventListener('click', () => {
      menuToggle.classList.remove('active');
      ulInicial.classList.remove('active');
    });
  });
}

// Scroll Animation
function initScrollAnimation() {
  const scrollElements = document.querySelectorAll('.scroll-animate');
  
  const elementInView = (el, dividend = 1) => {
    const elementTop = el.getBoundingClientRect().top;
    return (
      elementTop <= (window.innerHeight || document.documentElement.clientHeight) / dividend
    );
  };
  
  const displayScrollElement = (element) => {
    element.classList.add('visible');
  };
  
  const handleScrollAnimation = () => {
    scrollElements.forEach((el) => {
      if (elementInView(el, 1.1)) {
        displayScrollElement(el);
      }
    });
  };
  
  // Initial check
  handleScrollAnimation();
  
  // Check on scroll
  window.addEventListener('scroll', handleScrollAnimation);
}

// Initialize when DOM is loaded
// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  atualizarEtapa(1);
  initScrollAnimation();
  initCarousel();
  setTimeout(() => {
    window.carregarDadosLocalmente();
    configurarEdicaoBidirecional();
  }, 100);
});

// Carousel Vagas de Emprego
function initCarousel() {
  const track = document.querySelector('.carousel-track');
  if (!track) return;
  const cards = Array.from(track.querySelectorAll('.destaque-card'));
  const prevBtn = document.querySelector('.carrossel-btn-prev');
  const nextBtn = document.querySelector('.carrossel-btn-next');
  const dotsContainer = document.querySelector('.carrossel-dots');
  let currentSlide = 0;
  const totalSlides = cards.length;

  if (totalSlides === 0) return;

  // Generate dots
  if (dotsContainer) {
    dotsContainer.innerHTML = '';
    cards.forEach((_, index) => {
      const dot = document.createElement('button');
      dot.classList.add('carrossel-dot');
      if (index === 0) dot.classList.add('active');
      dot.setAttribute('aria-label', `Ir para vaga ${index + 1}`);
      dot.addEventListener('click', () => goToSlide(index));
      dotsContainer.appendChild(dot);
    });
  }

  function updateTrack() {
    // Get the width of a single card including any gap
    const firstCard = cards[0];
    if (!firstCard) return;
    
    const containerWidth = track.parentElement.offsetWidth;
    const computedStyle = window.getComputedStyle(firstCard);
    const cardMargin = parseFloat(computedStyle.marginLeft) + parseFloat(computedStyle.marginRight);
    const cardWidth = firstCard.offsetWidth + cardMargin;
    
    // On mobile, use card width; on desktop, use full container width
    const isMobile = window.innerWidth <= 820;
    const slideWidth = isMobile ? cardWidth : containerWidth;
    
    track.style.transform = `translateX(-${currentSlide * slideWidth}px)`;
    
    // Update dots
    if (dotsContainer) {
      const dots = dotsContainer.querySelectorAll('.carrossel-dot');
      dots.forEach((dot, index) => {
        dot.classList.toggle('active', index === currentSlide);
      });
    }
  }

  function goToSlide(slideIndex) {
    currentSlide = Math.max(0, Math.min(slideIndex, totalSlides - 1));
    updateTrack();
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => goToSlide(currentSlide - 1));
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => goToSlide(currentSlide + 1));
  }

  window.addEventListener('resize', () => updateTrack());
  updateTrack();
}

// --- FUNÇÕES DE PERSISTÊNCIA E SINCRONIZAÇÃO LOCAL ---

window.salvarDadosLocalmente = function() {
    let fotoPosicao = 'esquerda';
    const btnAtivo = document.querySelector('.BtnAlinhamento.active');
    if (btnAtivo) {
        fotoPosicao = btnAtivo.getAttribute('data-posicao');
    }
    
    const cursosSalvar = typeof window.cursos !== 'undefined' ? window.cursos : [];
    const experienciasSalvar = typeof window.listaExperiencia !== 'undefined' ? window.listaExperiencia : [];
    const habilidadesSalvar = typeof window.listaHabilidades !== 'undefined' ? window.listaHabilidades : [];
    const infoAdicionaisSalvar = typeof window.listaInfoAdicional !== 'undefined' ? window.listaInfoAdicional : [];

    const dados = {
        nome: document.getElementById('Nome').value,
        estado: document.getElementById('Estados').value,
        cidade: document.getElementById('Cidade').value,
        email: document.getElementById('Email').value,
        ddd: document.getElementById('DDD').value,
        whatsapp: document.getElementById('whatsapp').value,
        redeSocial: {
            githubChecked: document.getElementById('RadioGithub').checked,
            linkedinChecked: document.getElementById('RadioLinkedIn').checked,
            todasChecked: document.getElementById('Todas').checked,
            githubUser: document.getElementById('InputGithub').value,
            linkedinUser: document.getElementById('InputLinkedIn').value
        },
        incluirFoto: document.getElementById('IncluirFoto').checked,
        fotoPosicao: fotoPosicao,
        objetivos: document.getElementById('Objetivos').value,
        ensinoMedio: {
            incompleto: document.getElementById('incompleto').checked,
            completo: document.getElementById('completo').checked,
            colegio: document.getElementById('Colegio').value,
            ano: document.getElementById('DataDeFormação').value
        },
        cursos: cursosSalvar,
        experiencias: experienciasSalvar,
        habilidades: habilidadesSalvar,
        habilitacao: {
            a: document.getElementById('A').checked,
            b: document.getElementById('B').checked,
            ab: document.getElementById('A/B').checked,
            outros: document.getElementById('Outros').checked,
            valorOutros: document.getElementById('InputOutros').value
        },
        informacoesAdicionais: infoAdicionaisSalvar
    };

    localStorage.setItem('kelcv_dados_curriculo', JSON.stringify(dados));
};

window.carregarDadosLocalmente = function() {
    const dadosSalvos = localStorage.getItem('kelcv_dados_curriculo');
    if (!dadosSalvos) return;

    try {
        const dados = JSON.parse(dadosSalvos);

        document.getElementById('Nome').value = dados.nome || '';
        document.getElementById('Estados').value = (dados.estado && dados.estado !== 'Selecione o Estado') ? dados.estado : '';
        document.getElementById('Cidade').value = dados.cidade || '';
        document.getElementById('Email').value = dados.email || '';
        document.getElementById('DDD').value = dados.ddd || '';
        document.getElementById('whatsapp').value = dados.whatsapp || '';

        document.getElementById('RadioGithub').checked = dados.redeSocial?.githubChecked || false;
        document.getElementById('RadioLinkedIn').checked = dados.redeSocial?.linkedinChecked || false;
        document.getElementById('Todas').checked = dados.redeSocial?.todasChecked || false;
        document.getElementById('InputGithub').value = dados.redeSocial?.githubUser || '';
        document.getElementById('InputLinkedIn').value = dados.redeSocial?.linkedinUser || '';

        document.getElementById('IncluirFoto').checked = dados.incluirFoto || false;
        const fotoData = localStorage.getItem('kelcv_foto_base64');
        if (fotoData && dados.incluirFoto) {
            document.getElementById('FotoCv').src = fotoData;
            document.getElementById('FotoCvContainer').style.display = 'block';
            document.getElementById('FotoNomeArquivo').innerText = "Foto carregada";
        } else {
            document.getElementById('FotoCvContainer').style.display = 'none';
        }
        
        if (dados.incluirFoto) {
            document.getElementById('ControleFotoUpload').style.display = 'flex';
        }

        const posicao = dados.fotoPosicao || 'esquerda';
        const btnsAlinhamento = document.querySelectorAll('.BtnAlinhamento');
        btnsAlinhamento.forEach(btn => {
            if (btn.getAttribute('data-posicao') === posicao) {
                btn.classList.add('active');
                btn.style.background = 'var(--Botoes)';
                btn.style.color = 'white';
            } else {
                btn.classList.remove('active');
                btn.style.background = 'white';
                btn.style.color = 'var(--Botoes)';
            }
        });
        aplicarAlinhamentoFoto(posicao);

        document.getElementById('Objetivos').value = dados.objetivos || '';

        document.getElementById('incompleto').checked = dados.ensinoMedio?.incompleto || false;
        document.getElementById('completo').checked = dados.ensinoMedio?.completo || false;
        document.getElementById('Colegio').value = dados.ensinoMedio?.colegio || '';
        document.getElementById('DataDeFormação').value = dados.ensinoMedio?.ano || '';

        document.getElementById('A').checked = dados.habilitacao?.a || false;
        document.getElementById('B').checked = dados.habilitacao?.b || false;
        document.getElementById('A/B').checked = dados.habilitacao?.ab || false;
        document.getElementById('Outros').checked = dados.habilitacao?.outros || false;
        document.getElementById('InputOutros').value = dados.habilitacao?.valorOutros || '';

        if (typeof window.cursos !== 'undefined') window.cursos = dados.cursos || [];
        if (typeof window.listaExperiencia !== 'undefined') window.listaExperiencia = dados.experiencias || [];
        if (typeof window.listaHabilidades !== 'undefined') window.listaHabilidades = dados.habilidades || [];
        if (typeof window.listaInfoAdicional !== 'undefined') window.listaInfoAdicional = dados.informacoesAdicionais || [];

        if (typeof window.atualizarLista === 'function') window.atualizarLista();
        if (typeof window.atualizarListaExp === 'function') window.atualizarListaExp();
        
        // Habilidades
        const HabilidadesCV = document.getElementById('HabilidadesCv');
        if (HabilidadesCV) {
            HabilidadesCV.innerHTML = '';
            const H2Habilidades = document.getElementById('H2Habilidades');
            if (dados.habilidades && dados.habilidades.length > 0) {
                if (H2Habilidades) H2Habilidades.style.display = 'block';
                dados.habilidades.forEach((hab, idx) => {
                    const ul = document.createElement("ul");
                    ul.style.position = 'relative';
                    ul.style.display = 'flex';
                    ul.style.alignItems = 'center';
                    ul.style.justifyContent = 'space-between';
                    ul.innerHTML = `<li>• ${hab}</li> 
                    <span class="btn-remover-item" onclick="window.removerHabilidade(${idx})" style="cursor:pointer; color:#e74c3c; margin-left:10px; font-size:0.8rem;" title="Remover habilidade">❌</span>`;
                    HabilidadesCV.appendChild(ul);
                });
            }
        }

        if (typeof window.Hablitação === 'function') window.Hablitação();
        if (typeof window.mostrarInputOutros === 'function') window.mostrarInputOutros();

        // Informações adicionais
        const infoCV = document.getElementById('InformaçõesAdicionaisCv');
        const InformacoesHeader = document.getElementById('Informacoes');
        if (infoCV) {
            infoCV.innerHTML = '';
            if (dados.informacoesAdicionais && dados.informacoesAdicionais.length > 0) {
                if (InformacoesHeader) InformacoesHeader.style.display = 'block';
                dados.informacoesAdicionais.forEach((info, idx) => {
                    const ul = document.createElement("ul");
                    ul.style.position = 'relative';
                    ul.style.display = 'flex';
                    ul.style.alignItems = 'center';
                    ul.style.justifyContent = 'space-between';
                    ul.innerHTML = `<li>• ${info}</li>
                    <span class="btn-remover-item" onclick="window.removerInfoAdicional(${idx})" style="cursor:pointer; color:#e74c3c; margin-left:10px; font-size:0.8rem;" title="Remover informação">❌</span>`;
                    infoCV.appendChild(ul);
                });
            }
        }

        if (typeof window.EnsinoMédio === 'function') window.EnsinoMédio();
        if (typeof window.DivEnsinoMédio === 'function') window.DivEnsinoMédio();
        if (typeof window.mostrarInput === 'function') window.mostrarInput();

        document.getElementById('NomeCv').innerText = dados.nome || '';
        document.getElementById('ObjetivoCv').innerText = dados.objetivos || '';
        if (dados.objetivos) {
            document.getElementById('H2ObjetivoCv').style.display = 'block';
            document.getElementById('ObjetivoCv').style.display = 'block';
        }
        
        if (dados.cidade && dados.estado && dados.estado !== 'Selecione o Estado') {
            document.getElementById('CidadeCv').innerHTML = `<strong>Cidade:</strong> ${dados.cidade}/${dados.estado.toUpperCase()}`;
        } else if (dados.cidade) {
            document.getElementById('CidadeCv').innerHTML = `<strong>Cidade:</strong> ${dados.cidade}`;
        } else {
            document.getElementById('CidadeCv').innerHTML = '';
        }
        
        if (dados.email) {
            document.getElementById('EmailCv').innerHTML = `<strong>E-mail:</strong> ${dados.email}`;
        } else {
            document.getElementById('EmailCv').innerHTML = '';
        }
        
        if (dados.whatsapp && dados.ddd) {
            document.getElementById('WhatsappCv').innerHTML = `<strong>Telefone:</strong> (${dados.ddd}) ${dados.whatsapp}`;
        } else {
            document.getElementById('WhatsappCv').innerHTML = '';
        }
        
        if (dados.redeSocial?.githubUser) {
            document.getElementById('GithubCv').innerHTML = `<strong>GitHub:</strong> ${dados.redeSocial.githubUser}`;
            document.getElementById('GithubCv').style.display = 'block';
        } else {
            document.getElementById('GithubCv').style.display = 'none';
        }
        
        if (dados.redeSocial?.linkedinUser) {
            document.getElementById('LinkedInCv').innerHTML = `<strong>LinkedIn:</strong> ${dados.redeSocial.linkedinUser}`;
            document.getElementById('LinkedInCv').style.display = 'block';
        } else {
            document.getElementById('LinkedInCv').style.display = 'none';
        }

    } catch (e) {
        console.error("Erro ao carregar dados do currículo:", e);
    }
};

function configurarEdicaoBidirecional() {
    const mapeamento = [
        { cvId: 'NomeCv', formId: 'Nome' },
        { cvId: 'ObjetivoCv', formId: 'Objetivos' }
    ];

    mapeamento.forEach(item => {
        const el = document.getElementById(item.cvId);
        if (el) {
            el.addEventListener('blur', () => {
                const formEl = document.getElementById(item.formId);
                if (formEl) formEl.value = el.innerText;
                window.salvarDadosLocalmente();
            });
        }
    });

    const emailCv = document.getElementById('EmailCv');
    if (emailCv) {
        emailCv.addEventListener('blur', () => {
            const texto = emailCv.innerText.replace(/e-?mail:/i, "").trim();
            document.getElementById('Email').value = texto;
            window.salvarDadosLocalmente();
        });
    }

    const cidadeCv = document.getElementById('CidadeCv');
    if (cidadeCv) {
        cidadeCv.addEventListener('blur', () => {
            const texto = cidadeCv.innerText.replace("Cidade:", "").trim();
            const partes = texto.split("/");
            if (partes.length === 2) {
                document.getElementById('Cidade').value = partes[0].trim();
                document.getElementById('Estados').value = partes[1].trim().toLowerCase();
            } else {
                document.getElementById('Cidade').value = texto;
            }
            window.salvarDadosLocalmente();
        });
    }

    const whatsappCv = document.getElementById('WhatsappCv');
    if (whatsappCv) {
        whatsappCv.addEventListener('blur', () => {
            const texto = whatsappCv.innerText.replace("Telefone:", "").trim();
            const dddMatch = texto.match(/\(([^)]+)\)/);
            if (dddMatch && dddMatch[1]) {
                document.getElementById('DDD').value = dddMatch[1];
                document.getElementById('whatsapp').value = texto.replace(dddMatch[0], "").trim();
            } else {
                document.getElementById('whatsapp').value = texto;
            }
            window.salvarDadosLocalmente();
        });
    }

    const githubCv = document.getElementById('GithubCv');
    if (githubCv) {
        githubCv.addEventListener('blur', () => {
            const user = githubCv.innerText.replace(/github:/i, "").trim();
            document.getElementById('InputGithub').value = user;
            window.salvarDadosLocalmente();
        });
    }

    const linkedinCv = document.getElementById('LinkedInCv');
    if (linkedinCv) {
        linkedinCv.addEventListener('blur', () => {
            const user = linkedinCv.innerText.replace("LinkedIn:", "").trim();
            document.getElementById('InputLinkedIn').value = user;
            window.salvarDadosLocalmente();
        });
    }
}

