class Plot {
  /**
   * @class
   * @param {Number} commoner_num number of commoners instantiated in the model
   */
  constructor(commoner_num) {
    // ~~~~~~~~~~~~~~~~~~~~~~~~~~~~ //
    // this Object below contains   //
    // all the data features needed //
    // to plot the information      //
    // ~~~~~~~~~~~~~~~~~~~~~~~~~~~~ //
    this.data = {
      general_happyness: [],
      agents_happyness: this.init_happyness(),
      inequality_happiness: [],
      damage: [],
      unusable: [],
      datum: []
    }
    // console.log(this.data.agents_happyness);
    // this.data.agents_happyness.forEach( row => console.log(row))

    /// ~~~ set agets_happyness to empty array ~~~ ///
    for (let i = 0; i < commoner_num; i++) {
      this.data.agents_happyness[i] = []
    }
    /// ~~~ adjust this to have more data points shown in the plot ~~~ ///
    this.max_data_points = 200
    /// ~~~ initialize the chart ~~~ ///
    this.chart
    this.init_chart()
    this.init_bar_chart()
  }

  init_happyness(num) {

    let arr = []
    for (let i = 0; i < num; i++) {
      let columns = []
      for (let j = 0; j < 1; j++) {
        columns[j] = []
      }
      arr[i] = columns
    }
    return arr
  }
  /**
    * Set the data do be displayed as a plot
    * @param {Number} general_happyness value passed from the model
    * @param {Array} agents_happyness Array of happynes data-points
    * @param {Number} damage value of the damage at a specific time
    * @param {Number} unusable number of unusable fields at a specific time
    * @param {Number} days number of days passed from the beginning of the simulation
    */
  set_data(general_happyness, agents_happyness, inequality, damage, unusable, days) {
    this.data.general_happyness.push(general_happyness)
    this.check_overflow_data(this.data.general_happyness)
    // change this to make add array as a column
    let idx = 0
    this.data.agents_happyness.forEach(row => {
      row.push(agents_happyness[idx])
      this.check_overflow_data(row)
      idx++
    })
    this.data.inequality_happiness.push(inequality)
    this.check_overflow_data(this.data.inequality_happiness)
    // this.data.agents_happyness.push(agents_happyness)
    this.data.damage.push(damage)
    this.check_overflow_data(this.data.damage)
    this.data.unusable.push(unusable)
    this.check_overflow_data(this.data.unusable)
    this.data.datum.push(days)
    this.check_overflow_data(this.data.datum)
  }

  /**
   * removes the first element of the array if the number of data-points
   * exceeds the maximum allowed data points, this can be set above in line 27
   * @param {Array} arr
   */
  check_overflow_data(arr) {
    if (arr.length > this.max_data_points) {
      arr.splice(0, 1)
    }
  }
  /**
   * @returns width and height of the HTML container element
   */
  get_dims() {
    return {
      w: document.getElementById('chart').getBoundingClientRect().width,
      h: innerHeight - 100
    }
  }
  /**
   * initializes the chart according to the c3.js standards
   */
  init_chart() {
    this.chart = c3.generate({
      bindto: '#chart',
      size: {
        width: 1000,
        height: 650
        // width: this.get_dims().w * 0.95,
        // height: this.get_dims().h * 0.95
      },
      padding: {
        top: 20,
        right: 75,
        bottom: 20,
        left: 75
      },
      data: {
        x: 'datum',
        columns: [],
      },
      // axis: {
      //   x: {
      //     type: 'timeseries',
      //     // tick: {
      //     //   format: this.date_format,
      //     //   multiline: true,
      //     //   count: 10
      //     // },
      //   },
      // },
      subchart: {
        show: true
      },
      point: {
        r: 2,
        focus: {
          expand: {
            r: 5
          }
        }
      },
      transition: {
        duration: null
      },
      // onresize: () => {
      //   this.chart.resize({
      //     width: this.get_dims().w * 0.95,
      //     height: this.get_dims().h * 0.95
      //   })
      // }
    })
  }
  /**
   * updates all the values that are passed to the chart object
   */
  update_chart() {
    // this.parse_data(this.data)
    // console.log(this.parse_data(this.data))
    const data = JSON.parse(JSON.stringify(this.data))
    this.chart.load({
      columns: this.parse_data(data)
    })


    this.bar_chart.load({
      json: this.parse_data_happiness(data['agents_happyness']),
      keys: {
        x: 'name',
        value: ['value']
      }
    })
  }

  /**
   * initialize bar chart according to c3.js standards
   */
  init_bar_chart() {
    this.bar_chart = c3.generate({
      bindto: '#bar-chart',
      size: {
        width: 1000,
        height: 650
        // width: this.get_dims().w * 0.95,
        // height: this.get_dims().h * 0.75
      },
      padding: {
        top: 75,
        right: 75,
        bottom: 75,
        left: 75
      },
      data: {
        json: {},
        type: 'bar',
        order: null
      },
      keys: {
        x: 'name',
        value: ['value']
      },
      axis: {
        x: {
          type: 'category'
        }
      },
      color: {
        pattern: ['#00f', '#f00']
      },
      legend: {
        show: false
      },
    })
  }

  /**
   * convert the data so that is readable for the c3.js
   * plot generator
   * @param {Object} obj
   */
  parse_data(obj) {
    const values = []
    Object.keys(obj).forEach(key => {
      if (key === 'agents_happyness') {
        // const agents_happyness = [...obj[key]]
        // let idx = 0
        // agents_happyness.forEach(arr => {
        //   arr.unshift('commoner-' + idx)
        //   values.push(arr)
        //   idx++
        // })
      } else {
        const arr = [...obj[key]]
        arr.unshift(key);
        values.push(arr);
      }
    })
    return values
  }


  parse_data_happiness(data) {
    // get the las element as array
    // console.log(data)
    const last_elements = []
    for (let index = 0; index < data.length; index++) {
      const element = data[index]
      // last_elements.push([`commoner_${index}`, element[element.length - 1]])
      last_elements.push({
        name: `cmmnr_${index}`,
        value: element[element.length - 1]
      })

    }
    const result = last_elements.sort((a, b) => a['value'] - b['value'])
    return result
    // console.log(last_elements)
  }
}