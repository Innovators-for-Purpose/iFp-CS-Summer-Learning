#TODO Dashboard exercise
import streamlit as st
import pandas as pd
import numpy as np

progress_bar = st.sidebar.progress(0)
status_text = st.sidebar.empty()
chart = st.empty()

data = pd.read_csv('which_social_media_platforms_are_most_popular_data_2026-10-19.csv')
data['Year'] = pd.to_datetime(data['Year'])
data = data.set_index('Year')
st.write(data)
chart.line_chart(data)

for row in data.itertuples():
    # Generate new rows based on the last value (random walk)
    new_rows = row  # noqa: NPY002
    # Append new rows to existing data
    data = np.concatenate([data, new_rows])
    # Update the chart with full data
    chart.line_chart(data)
    # Scale progress to show 0-100% with 50 iterations
    progress = i * 2
    status_text.text(f"{progress}% complete")
    progress_bar.progress(progress)
    time.sleep(10)

progress_bar.empty()

# Streamlit widgets automatically run the script from top to bottom. Since
# this button is not connected to any other logic, it just causes a plain
# rerun.
st.button("Rerun")