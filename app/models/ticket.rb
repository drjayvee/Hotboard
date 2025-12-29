class Ticket < ApplicationRecord
  enum :state, %i[backlog next in_progress done], default: :backlog

  validates :title, :description, presence: true
end
