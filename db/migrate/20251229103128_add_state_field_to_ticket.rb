class AddStateFieldToTicket < ActiveRecord::Migration[8.1]
  def change
    add_column :tickets, :state, :integer, default: 0, null: false
  end
end
