import { Controller } from "@hotwired/stimulus"

export default class extends Controller {
  static targets = ["draggable", "dropzone"]

  draggableTargetConnected(element) {
    if (element.dragStartListenerSet) return // Turbo morph can lead to multiple listeners

    element.addEventListener('dragstart', e => this.#start(e))
    element.dragStartListenerSet = true
  }

  dropzoneTargetConnected(element) {
    element.addEventListener('dragover', e => e.preventDefault())
    element.addEventListener('drop', e => this.#drop(e))
  }

  /**
   * @param {DragEvent} event
   */
  #start(event) {
    event.dataTransfer.setData(
        'changeStateUrl',
        event.currentTarget.dataset.changeStateUrl
    )
    event.dataTransfer.setData(
        'currentState',
        event.currentTarget.closest('[data-ticket-state]').dataset.ticketState
    )
  }

  /**
   * @param {DragEvent} event
   */
  #drop(event) {
    const changeStateUrl = event.dataTransfer.getData('changeStateUrl')
    const currentState = event.dataTransfer.getData('currentState')
    const targetState = event.currentTarget.dataset.ticketState

    if (!targetState) return // not a valid drop zone
    if (currentState === targetState) return

    event.preventDefault()

    const link = document.createElement('a')
    link.setAttribute('href', `${changeStateUrl}?state=${targetState}`)
    link.setAttribute('data-turbo-method', 'post')
    link.style.display = 'none'
    document.body.appendChild(link)

    link.click()
    link.remove()
  }
}
