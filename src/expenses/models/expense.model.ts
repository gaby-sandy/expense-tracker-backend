
import { Category } from '../category.enum.js';
import { ExpenseResponseDto } from '../dto/expenseResponseDTO.dto.js';

export class Expense {
  private _title: string;
  private _amount: number;
  private _category: Category;
  private _date: Date;

  constructor(
    public readonly id: number,
    title: string,
    amount: number,
    category: Category,
    date: Date,
  ) {
    if (!Number.isInteger(id) || id <= 0) {
      throw new Error('ID inválido');
    }

    this._title = this.validateTitle(title);
    this._amount = this.validateAmount(amount);
    this._category = this.validateCategory(category);
    this._date = this.validateDate(date);
  }

  // GETTERS

  public get title(): string {
    return this._title;
  }

  public get amount(): number {
    return this._amount;
  }

  public get category(): Category {
    return this._category;
  }

  public get date(): Date {
    return new Date(this._date.getTime());
  }

  // MÉTODOS PÚBLICOS

  public updateTitle(newTitle: string): void {
    this._title = this.validateTitle(newTitle);
  }

  public updateAmount(newAmount: number): void {
    this._amount = this.validateAmount(newAmount);
  }

  public updateCategory(newCategory: Category): void {
    this._category = this.validateCategory(newCategory);
  }

  public updateDate(newDate: Date): void {
    this._date = this.validateDate(newDate);
  }

  public getDescription(): string {
    return `${this.title}: R$ ${this.amount.toFixed(2)}`;
  }

  // VALIDAÇÕES PRIVADAS

  private validateTitle(title: string): string {
    const normalizedTitle = title.trim();

    if (normalizedTitle.length === 0) {
      throw new Error('O título não pode ser vazio');
    }

    return normalizedTitle;
  }

  private validateAmount(amount: number): number {
    if (!Number.isFinite(amount) || amount <= 0) {
      throw new Error('O valor da despesa deve ser positivo');
    }

    return amount;
  }

  private validateCategory(category: Category): Category {
    if (!Object.values(Category).includes(category)) {
      throw new Error('Categoria inválida');
    }

    return category;
  }

  private validateDate(date: Date): Date {
    if (!(date instanceof Date) || Number.isNaN(date.getTime())) {
      throw new Error('Data inválida');
    }

    return new Date(date.getTime());
  }

  public toJSON(): ExpenseResponseDto {
  return {
    id: this.id,
    title: this.title,
    amount: this.amount,
    category: this.category,
    date: this.date.toISOString().slice(0, 10),
  };
}
}
