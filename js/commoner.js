class Commoner {
  /**
   * @class
   * @param {String} trait what kind of strategy the commoner uses when he has to decide upon a given task
   * @param {Number} monthly_hours number of hours the agent needs to work each month
   * @param {Number} id identity number
   */
  constructor(trait, monthly_hours, id) {
    this.trait = trait || null
    this.position = {
      x: 0,
      y: 0
    }
    this.monthly_hours = monthly_hours
    this.happiness = 100 //random_int(100)
    this.id = nf(id, 4)


    this.resting = false
    this.swapping = false
    this.done_for_the_month = false

    /// ~~~ tendency to execute one of the three traits ~~~ ///
    this.probabilities = {
      work: [0, 0, 0, 0, 0, 0, 1, 2],
      swap: [0, 1, 1, 1, 1, 1, 1, 2],
      rest: [0, 1, 2, 2, 2, 2, 2, 2],
      mixed: [0, 1, 2]
    }

    this.colors = {
      swap: '#f8f',
      done_for_the_month: '#0ff',
      resting: '#fc0',
      work: '#33f'
    }


    this.flip_view = false

    this.actions_memory = []
    this.init();
  }
  /**
   * initializes tthe commoner at a random position on the grid
   */
  init() {
    this.position.x = random_int(sizes.grid)
    this.position.y = random_int(sizes.grid)
  }
  /**
   * moves the commoner randomly on the grid
   */
  move() {
    this.position.x += this.step()
    this.position.y += this.step()
    this.edge()
  }
  /**
   * no more agents falling off the endge of the grid...
   */
  edge() {
    // wrap around with modulo
    this.position.x = (this.position.x + sizes.grid) % sizes.grid
    this.position.y = (this.position.y + sizes.grid) % sizes.grid
  }
  /**
   * @returns {Number} returns a random value between -1, 0, and 1
   */
  step() {
    return -1 + random_int(3)
  }
  /**
   * @returns {String} returns whether the agent decides to work, swap or rest and saves the action in his memory
   */
  decision() {
    // here we use step as it returns a value between -1 and 1 
    // there is only the need to map those values to swap, work or rest
    if (this.done_for_the_month || this.resting) {
      return 'rest'
    } else if (this.swapping) {
      this.swapping = false
      return 'work'
    } else {
      const action = this.decide_action();
      // console.log(action, this.trait);
      this.actions_memory.push(action)
      if (action === 'swap') {
        this.swapping = true
      } else if (action === 'rest') {
        // console.log('rest');
        this.resting = true
        this.increase_happiness(1)
      }
      return action
    }
  }

  increase_happiness(val) {
    this.happiness += val
  }

  /**
   * @returns {String} an action from the actions global Array, see globals.js
   */
  decide_action() {
    // console.log(this.probabilities[this.trait]);
    const probability = this.probabilities[this.trait]
    const prob_idx = random_int(probability.length)
    const idx = probability[prob_idx]
    // console.log(this.trait, probability[prob_idx], actions[idx]);
    return actions[idx]
  }
  /**
   * reduces the happiness of one commoner by a specific value
   * @param {Number} val
   */
  reduce_happiness(val) {
    this.happiness -= val
    if (this.happiness < 0) this.happiness = 0
  }
  /**
   * reduces the happiness of the commoner based on the amount of non worked hours
   */
  monthly_hours_leftover() {
    console.log('///////////////////////////');
    console.log(this.monthly_hours, this.id);
    console.log(this.happiness);
    this.happiness -= this.monthly_hours
    console.log(this.happiness);
  }
  /**
   * the commoer gets to work for some hours
   * @param {Number} hours
   */
  work(hours) {
    this.monthly_hours -= hours
    if (this.monthly_hours <= 0) {
      this.done_for_the_month = true
    }
  }
  /**
   * @returns {Object} returns work, swap and rest as percentage
   */
  get_actions_percentage() {
    const work = (this.actions_memory.filter(memory => memory === 'work').length / this.actions_memory.length) * 100
    const swap = (this.actions_memory.filter(memory => memory === 'swap').length / this.actions_memory.length) * 100
    const rest = (this.actions_memory.filter(memory => memory === 'rest').length / this.actions_memory.length) * 100
    return { work, swap, rest }
  }
  /**
   * dispays happyness as an emoji
   */
  show_happiness() {
    this.flip_view = !this.flip_view
  }
  /**
   * shows the commoner on the grid infrastructure
   */
  display() {


    noStroke()
    if (this.done_for_the_month) {
      fill(this.colors.done_for_the_month)
    } else if (this.resting) {
      fill(this.colors.resting)
    } else if (this.swapping) {
      fill(this.colors.swap)
    } else {
      fill(this.colors.work)
    }
    ellipse((this.position.x * sizes.cell) + (sizes.cell / 2), (this.position.y * sizes.cell) + (sizes.cell / 2), sizes.cell * 0.9)



    if (this.flip_view) {

      let face = '🥳'
      if (this.happiness < 50) {
        face = '😭'
      }
      textSize(sizes.cell)
      text(face, this.position.x * sizes.cell, sizes.cell + (this.position.y * sizes.cell))
    }
  }
}