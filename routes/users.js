import express from 'express';
import {randomUUID} from 'crypto';
import user_model from '../models/user_model';

const router = express.Router();

router.get('/', async (req, res) => {
    try {
        const users = await Us
    } catch (error) {
        res.status(500).send(error.message);
    }
})

router.delete('/:d', async(req, res) => {
    const {id} = req.params
})

