// GET 
const express = require('express');
const router = express.Router();
const transaction = require('../models/transactionModel');

router.get('/transaction', (req, res) => {
  const { id, description, amount, type, date } = req.query;

  let filteredTransaction = transaction.filter((item) =>
    (!id || item.id === parseInt(id)) &&
    (!description || item.description.toLowerCase().includes(description.toLowerCase())) &&
    (!amount || item.amount === parseFloat(amount)) &&
    (!type || item.type.toLowerCase() === type.toLowerCase()) &&
    (!date || item.date === date)
  );

  return filteredTransaction.length === 0
    ? res.status(404).json({
        status: 404,
        message: 'No transaction found',
      })
    : res.status(200).json({
        status: 200,
        message: 'Transaction retrieved successfully',
        data: filteredTransaction,
      });
});

// POST 
router.post('/transaction', (req, res) => {
  const { description, amount, type, date } = req.body;

  if (!description || !amount || !type || !date) {
    return res.status(400).json({
      status: 400,
      message: 'All fields are required',
    });
  }

  const newTransaction = {
    id: transaction.length + 1,
    description,
    amount,
    type,
    date,
  };

  transaction.push(newTransaction);

  res.status(201).json({
    status: 201,
    message: 'Transaction created successfully',
    data: newTransaction,
  });
});

// PUT 
router.put('/transaction/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = transaction.findIndex((t) => t.id === id);

  if (index === -1) {
    return res.status(404).json({
      status: 404,
      message: `Transaction with ID ${id} not found`,
    });
  }

  transaction[index] = { id, ...req.body };

  res.status(200).json({
    status: 200,
    message: 'Transaction updated successfully',
    data: transaction[index],
  });
});

// DELETE 
router.delete('/transaction/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = transaction.findIndex((t) => t.id === id);

  if (index === -1) {
    return res.status(404).json({
      status: 404,
      message: `Transaction with ID ${id} not found`,
    });
  }

  transaction.splice(index, 1);

  res.status(200).json({
    status: 200,
    message: 'Transaction deleted successfully',
  });
});

module.exports = router;
