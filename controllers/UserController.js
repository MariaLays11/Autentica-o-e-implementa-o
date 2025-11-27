import { AppDataSource } from '../config/data-source';
import User from '../domain/models/User';

import { Email } from '../domain/valueObjects/Email.js';
import { Password } from '../domain/valueObjects/Password.js';
import { UniqueID } from '../domain/valueObjects/UniqueID.js';

const userRepository = AppDataSource.getRepository(User);

export default {
    async create(req, res) {
        try {
            const { name, email, password } = req.body;

            // --- VALIDANDO COM OS VALUE OBJECTS ---
            const emailVO = Email.create(email);
            const passwordVO = Password.create(password);
            const idVO = UniqueID.create();

            // --- CRIAR USUÁRIO COM DADOS VALIDADOS ---
            const user = userRepository.create({
                id: idVO.value,
                name,
                email: emailVO.value,
                password: passwordVO.value
            });

            const result = await userRepository.save(user);
            return res.json(result);

        } catch (err) {
            console.error(err);
            return res.status(400).json({ error: err.message });
        }
    },

    async delete(req, res) {
        try {
            const { id } = req.params;
            const result = await userRepository.delete(id);
            return res.json(result);
        } catch (err) {
            console.error(err);
            return res.status(500).json({ error: 'Erro ao deletar usuário' });
        }
    },

    async getAll(req, res) {
        try {
            const users = await userRepository.find();
            return res.json(users);
        } catch (err) {
            console.error(err);
            return res.status(500).json({ error: 'Erro ao buscar usuários' });
        }
    },

    async getOne(req, res) {
        try {
            const { id } = req.params;
            const user = await userRepository.findOneBy({ id });
            if (!user)
                return res.status(404).json({ error: 'Usuário não encontrado' });
            return res.json(user);
        } catch (err) {
            console.error(err);
            return res.status(500).json({ error: 'Erro ao buscar usuário' });
        }
    },

    async update(req, res) {
        try {
            const { id } = req.params;
            let user = await userRepository.findOneBy({ id });
            if (!user)
                return res.status(404).json({ error: 'Usuário não encontrado' });

            userRepository.merge(user, req.body);
            const result = await userRepository.save(user);
            return res.json(result);
        } catch (err) {
            console.error(err);
            return res.status(500).json({ error: 'Erro ao atualizar usuário' });
        }
    },
};
