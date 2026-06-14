import {Component} from 'react'
import {v4 as uuidv4} from 'uuid'
import MoneyDetails from '../MoneyDetails'
import TransactionItem from '../TransactionItem'
import './index.css'

const transactionTypeOptions = [
  {
    optionId: 'INCOME',
    displayText: 'Income',
  },
  {
    optionId: 'EXPENSES',
    displayText: 'Expenses',
  },
]

class MoneyManager extends Component {
  state = {
    titleInput: '',
    amountInput: '',
    optionId: transactionTypeOptions[0].optionId,
    transactionsList: [],
  }

  onChangeTitle = event => {
    this.setState({titleInput: event.target.value})
  }

  onChangeAmount = event => {
    this.setState({amountInput: event.target.value})
  }

  onChangeOption = event => {
    this.setState({optionId: event.target.value})
  }

  addTransaction = event => {
    event.preventDefault()

    const {titleInput, amountInput, optionId} = this.state

    const selectedOption = transactionTypeOptions.find(
      each => each.optionId === optionId,
    )

    const newTransaction = {
      id: uuidv4(),
      title: titleInput,
      amount: parseInt(amountInput),
      type: selectedOption.displayText,
    }

    this.setState(prevState => ({
      transactionsList: [...prevState.transactionsList, newTransaction],
      titleInput: '',
      amountInput: '',
      optionId: transactionTypeOptions[0].optionId,
    }))
  }

  deleteTransaction = id => {
    const {transactionsList} = this.state

    const updatedList = transactionsList.filter(eachItem => eachItem.id !== id)

    this.setState({transactionsList: updatedList})
  }

  getIncome = () => {
    const {transactionsList} = this.state

    return transactionsList.reduce((total, each) => {
      if (each.type === 'Income') {
        return total + each.amount
      }
      return total
    }, 0)
  }

  getExpenses = () => {
    const {transactionsList} = this.state

    return transactionsList.reduce((total, each) => {
      if (each.type === 'Expenses') {
        return total + each.amount
      }
      return total
    }, 0)
  }

  render() {
    const {titleInput, amountInput, optionId, transactionsList} = this.state

    const income = this.getIncome()
    const expenses = this.getExpenses()
    const balance = income - expenses

    return (
      <div className="money-manager-container">
        <div className="header-card">
          <h1 className="heading">Hi, Richard</h1>
          <p className="welcome-text">
            Welcome back to your <span>Money Manager</span>
          </p>
        </div>

        <MoneyDetails balance={balance} income={income} expenses={expenses} />

        <div className="bottom-section">
          <form className="transaction-card" onSubmit={this.addTransaction}>
            <h1 className="card-heading">Add Transaction</h1>

            <label htmlFor="title">TITLE</label>
            <input
              type="text"
              id="title"
              className="input"
              placeholder="TITLE"
              value={titleInput}
              onChange={this.onChangeTitle}
            />

            <label htmlFor="amount">AMOUNT</label>
            <input
              type="text"
              id="amount"
              className="input"
              placeholder="AMOUNT"
              value={amountInput}
              onChange={this.onChangeAmount}
            />

            <label htmlFor="type">TYPE</label>
            <select
              id="type"
              className="input"
              value={optionId}
              onChange={this.onChangeOption}
            >
              {transactionTypeOptions.map(each => (
                <option key={each.optionId} value={each.optionId}>
                  {each.displayText}
                </option>
              ))}
            </select>

            <button type="submit" className="add-btn">
              Add
            </button>
          </form>

          <div className="history-card">
            <h1 className="card-heading">History</h1>

            <ul className="transaction-list">
              <li className="transaction-header">
                <p>Title</p>
                <p>Amount</p>
                <p>Type</p>
                <p />
              </li>

              {transactionsList.map(eachItem => (
                <TransactionItem
                  key={eachItem.id}
                  transactionDetails={eachItem}
                  deleteTransaction={this.deleteTransaction}
                />
              ))}
            </ul>
          </div>
        </div>
      </div>
    )
  }
}

export default MoneyManager
