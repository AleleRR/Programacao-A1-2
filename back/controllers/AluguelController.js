import Aluguel from '../models/Aluguel.js';
import Categoria from '../models/Categoria.js';
import moment from 'moment';

const index = async (req, res) => {
    const alugueis = await Aluguel.findAll();
    res.json(alugueis);
};

const selecionarPorId = async (req, res) => {
    const { id } = req.params;
    const aluguel = await Aluguel.findByPk(id);
    res.json(aluguel);
};

const store = async (req, res) => {
    const { cliente, data_inicio, data_termino, categoria_id } = req.body;
    const categoria = await Categoria.findByPk(categoria_id);
    
    if (!categoria) return res.status(404).json({ error: 'Categoria não encontrada' });

    const inicio = moment(data_inicio);
    const termino = moment(data_termino);
    const dias = termino.diff(inicio, 'days') <= 0 ? 1 : termino.diff(inicio, 'days');
    const total = (dias / 30) * categoria.valor_mensal;

    const novo = await Aluguel.create({
        cliente, data_inicio, data_termino, categoria_id, valor_total: total.toFixed(2)
    });
    res.json(novo);
};

const alterar = async (req, res) => {
    const { id } = req.params;
    const { cliente, data_inicio, data_termino, categoria_id } = req.body;
    const categoria = await Categoria.findByPk(categoria_id);
    
    if (!categoria) return res.status(404).json({ error: 'Categoria não encontrada' });

    const inicio = moment(data_inicio);
    const termino = moment(data_termino);
    const dias = termino.diff(inicio, 'days') <= 0 ? 1 : termino.diff(inicio, 'days');
    const total = (dias / 30) * categoria.valor_mensal;

    await Aluguel.update({ cliente, data_inicio, data_termino, categoria_id, valor_total: total.toFixed(2) }, { where: { id } });
    res.json({ mensagem: "Aluguel alterado com sucesso!" });
};

const excluir = async (req, res) => {
    const { id } = req.params;
    await Aluguel.destroy({ where: { id } });
    res.json({ mensagem: "Aluguel excluído com sucesso!" });
};

export default { index, selecionarPorId, store, alterar, excluir };